<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use App\Models\EmailVerification;
use App\Mail\OtpMail;

class LoginController extends Controller
{
    /**
     * Display the login form.
     */
    public function create()
    {
        return Inertia::render('Auth/Login');
    }

    /**
     * Handle an incoming authentication request.
     * Laravel's Auth facade uses query builder with parameter binding,
     * automatically protecting against SQL injection.
     */
    public function store(Request $request)
    {
        // Validate credentials
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ], [
            'email.required' => 'Email wajib diisi',
            'email.email' => 'Format email tidak valid',
            'password.required' => 'Password wajib diisi',
        ]);

        // Attempt login - uses prepared statements internally (SQL injection safe)
        if (Auth::attempt($credentials, $request->boolean('remember'))) {
            $request->session()->regenerate();

            $user = Auth::user();
            
            // Check if email is verified
            if ($user->email_verified_at === null) {
                // Generate new OTP
                $otp = EmailVerification::generateOTP();
                
                // Delete old OTPs for this email
                EmailVerification::where('email', $user->email)->delete();
                
                // Create new OTP
                EmailVerification::create([
                    'email' => $user->email,
                    'otp_code' => Hash::make($otp),
                    'expires_at' => now()->addMinutes(10),
                ]);

                // Send email
                try {
                    Mail::to($user->email)->send(new OtpMail($otp, $user->name));
                } catch (\Exception $e) {
                    \Illuminate\Support\Facades\Log::error('Mail send failed: ' . $e->getMessage());
                }

                // Store email in session for verification page
                session(['verification_email' => $user->email]);
                
                return redirect()->route('verify.show')->with('info', 'Silakan verifikasi email Anda terlebih dahulu.');
            }

            // Redirect based on user role
            if ($user->isAdmin()) {
                return redirect()->route('admin.dashboard');
            }
            
            return redirect()->route('dashboard');
        }

        // If authentication fails
        throw ValidationException::withMessages([
            'email' => 'Email atau password salah.',
        ]);
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
