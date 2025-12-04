<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\EmailVerification;
use App\Mail\OtpMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rules;
use Inertia\Inertia;

class RegisterController extends Controller
{
    /**
     * Display the registration form.
     */
    public function create()
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     * Uses Laravel's Eloquent ORM which automatically protects against SQL injection
     * through parameter binding.
     */
    public function store(Request $request)
    {
        // Validate all fields - Laravel automatically sanitizes and validates
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                'regex:/^[a-zA-Z\s]+$/', // Only letters and spaces
            ],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'phone' => [
                'required',
                'string',
                'max:20',
                'regex:/^[0-9]+$/', // Only numbers
            ],
            'instansi' => ['required', 'string', 'max:255'],
            'password' => [
                'required',
                'confirmed',
                'min:8',
                'regex:/[A-Z]/',      // At least one uppercase letter
                'regex:/[@$!%*#?&]/', // At least one symbol
            ],
        ], [
            'name.required' => 'Nama lengkap wajib diisi',
            'name.regex' => 'Nama hanya boleh berisi huruf',
            'email.required' => 'Email wajib diisi',
            'email.email' => 'Format email tidak valid (harus menggunakan @)',
            'email.unique' => 'Email sudah terdaftar',
            'phone.required' => 'No. telepon wajib diisi',
            'phone.regex' => 'No. telepon hanya boleh berisi angka',
            'instansi.required' => 'Instansi/Organisasi wajib diisi',
            'password.required' => 'Password wajib diisi',
            'password.confirmed' => 'Konfirmasi password tidak cocok',
            'password.min' => 'Password minimal 8 karakter',
            'password.regex' => 'Password harus mengandung minimal 1 huruf besar dan 1 simbol (@$!%*#?&)',
        ]);

        // Create user using Eloquent ORM (SQL injection safe) - but unverified
        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'instansi' => $validated['instansi'],
            'password' => Hash::make($validated['password']),
            'email_verified_at' => null, // Not verified yet
        ]);

        // Generate OTP
        $otp = EmailVerification::generateOTP();
        EmailVerification::create([
            'email' => $validated['email'],
            'otp_code' => Hash::make($otp),
            'expires_at' => now()->addMinutes(10),
        ]);

        // Send OTP email
        try {
            Mail::to($validated['email'])->send(new OtpMail($otp, $validated['name']));
        } catch (\Exception $e) {
            // If email fails, delete the user and show error
            $user->delete();
            return back()->withErrors([
                'email' => 'Gagal mengirim email verifikasi. Silakan coba lagi.'
            ]);
        }

        // Store email in session for verification page
        session(['verification_email' => $validated['email']]);

        // Redirect to verification page
        return redirect()->route('verify.show')->with('success', 'Kode OTP telah dikirim ke email Anda');
    }
}
