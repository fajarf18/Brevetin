<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $query = User::query()->where('role', 'user')->with(['enrollments' => function($q) {
            $q->latest();
        }]);

        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('email', 'like', '%' . $request->search . '%');
            });
        }

        $users = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Admin/Users/Index', [
            'users' => $users,
            'filters' => $request->only(['search']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Users/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'phone' => 'nullable|string|max:20',
            'instansi' => 'nullable|string|max:255',
            'role' => 'required|in:user,admin',
        ]);

        $validated['password'] = bcrypt($validated['password']);
        
        User::create($validated);

        return redirect()->route('admin.users.index')->with('success', 'User created successfully.');
    }

    public function edit(User $user)
    {
        $user->load(['enrollments' => function($q) {
            $q->latest();
        }]);
        
        return Inertia::render('Admin/Users/Edit', [
            'user' => $user,
            'latest_enrollment' => $user->enrollments->first()
        ]);
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
            'phone' => 'nullable|string|max:20',
            'instansi' => 'nullable|string|max:255',
            'role' => 'required|in:user,admin',
            'is_verified' => 'boolean',
            'payment_status' => 'nullable|in:paid,pending,failed',
        ]);

        if ($request->filled('password')) {
            $request->validate(['password' => 'string|min:8']);
            $validated['password'] = bcrypt($request->password);
        } else {
            unset($validated['password']);
        }

        // Handle Email Verification
        if ($request->boolean('is_verified')) {
            if (!$user->hasVerifiedEmail()) {
                $user->markEmailAsVerified();
            }
        } else {
            $user->forceFill(['email_verified_at' => null])->save();
        }
        unset($validated['is_verified']);

        // Handle Payment Status (Update latest enrollment if exists)
        if ($request->filled('payment_status')) {
            $latestEnrollment = $user->enrollments()->latest()->first();
            if ($latestEnrollment) {
                $status = match($request->payment_status) {
                    'paid' => 'active',
                    'pending' => 'pending',
                    'failed' => 'cancelled',
                    default => 'pending'
                };
                
                $latestEnrollment->update([
                    'payment_status' => $request->payment_status,
                    'status' => $status
                ]);
            }
            unset($validated['payment_status']);
        }

        $user->update($validated);

        return redirect()->route('admin.users.index')->with('success', 'User updated successfully.');
    }

    public function destroy(User $user)
    {
        if ($user->role === 'admin') {
            return back()->with('error', 'Cannot delete admin user.');
        }

        $user->delete();

        return back()->with('success', 'User deleted successfully.');
    }
}
