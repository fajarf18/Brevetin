<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\PasswordReset;
use App\Mail\PasswordResetMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class ForgotPasswordController extends Controller
{
    /**
     * Show the request password reset form
     */
    public function showRequestForm()
    {
        return Inertia::render('Auth/ForgotPassword');
    }

    /**
     * Send reset password OTP to email
     */
    public function sendResetLink(Request $request)
    {
        $validated = $request->validate([
            'email' => ['required', 'string', 'email', 'exists:users,email'],
        ], [
            'email.required' => 'Email wajib diisi',
            'email.email' => 'Format email tidak valid',
            'email.exists' => 'Email tidak terdaftar',
        ]);

        // Get user
        $user = User::where('email', $validated['email'])->first();

        // Generate OTP
        $result = PasswordReset::createOTP($validated['email']);
        $otp = $result['otp'];

        // Send email
        try {
            Mail::to($validated['email'])->send(new PasswordResetMail($otp, $user->name));
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Password reset mail failed: ' . $e->getMessage());
            return back()->withErrors(['email' => 'Gagal mengirim email. Silakan coba lagi.']);
        }

        // Store email in session
        session(['password_reset_email' => $validated['email']]);

        return redirect()->route('password.otp')->with('success', 'Kode OTP telah dikirim ke email Anda');
    }

    /**
     * Show OTP verification form
     */
    public function showResetForm()
    {
        $email = session('password_reset_email');
        
        if (!$email) {
            return redirect()->route('password.request');
        }

        // Get latest password reset
        $reset = PasswordReset::where('email', $email)
            ->whereNull('verified_at')
            ->latest()
            ->first();

        $remaining_seconds = 0;
        if ($reset && !$reset->isExpired()) {
            // Calculate remaining seconds (from now to expires_at)
            $diff = now()->diffInSeconds($reset->expires_at, false);
            $remaining_seconds = (int) max(0, $diff);
        }

        return Inertia::render('Auth/ResetPasswordOtp', [
            'email' => $email,
            'remaining_seconds' => $remaining_seconds
        ]);
    }

    /**
     * Verify OTP code
     */
    public function verifyOtp(Request $request)
    {
        $request->validate([
            'otp' => ['required', 'string', 'size:6'],
        ], [
            'otp.required' => 'Kode OTP wajib diisi',
            'otp.size' => 'Kode OTP harus 6 digit',
        ]);

        $email = session('password_reset_email');
        
        if (!$email) {
            return back()->withErrors(['otp' => 'Session kedaluwarsa. Silakan request reset password ulang.']);
        }

        // Find the latest OTP
        $reset = PasswordReset::where('email', $email)
            ->whereNull('verified_at')
            ->latest()
            ->first();

        if (!$reset) {
            return back()->withErrors(['otp' => 'Kode OTP tidak ditemukan. Silakan minta kode baru.']);
        }

        if ($reset->isExpired()) {
            return back()->withErrors(['otp' => 'Kode OTP sudah kedaluwarsa. Silakan minta kode baru.']);
        }

        // Verify the OTP
        if (!Hash::check($request->otp, $reset->otp_code)) {
            return back()->withErrors(['otp' => 'Kode OTP salah. Silakan coba lagi.']);
        }

        // Mark as verified
        $reset->update(['verified_at' => now()]);

        // Set verified flag in session
        session(['password_reset_verified' => true]);

        return redirect()->route('password.reset')->with('success', 'OTP berhasil diverifikasi');
    }

    /**
     * Show new password form
     */
    public function showNewPasswordForm()
    {
        $email = session('password_reset_email');
        $verified = session('password_reset_verified');
        
        if (!$email || !$verified) {
            return redirect()->route('password.request');
        }

        return Inertia::render('Auth/ResetPassword', [
            'email' => $email
        ]);
    }

    /**
     * Reset password
     */
    public function resetPassword(Request $request)
    {
        $email = session('password_reset_email');
        $verified = session('password_reset_verified');
        
        if (!$email || !$verified) {
            return redirect()->route('password.request');
        }

        $validated = $request->validate([
            'password' => [
                'required',
                'confirmed',
                'min:8',
                'regex:/[A-Z]/',      // At least one uppercase letter
                'regex:/[@$!%*#?&]/', // At least one symbol
            ],
        ], [
            'password.required' => 'Password wajib diisi',
            'password.confirmed' => 'Konfirmasi password tidak cocok',
            'password.min' => 'Password minimal 8 karakter',
            'password.regex' => 'Password harus mengandung minimal 1 huruf besar dan 1 simbol (@$!%*#?&)',
        ]);

        // Update user password
        $user = User::where('email', $email)->first();
        if (!$user) {
            return back()->withErrors(['password' => 'User tidak ditemukan.']);
        }

        $user->update([
            'password' => Hash::make($validated['password'])
        ]);

        // Clean up
        PasswordReset::where('email', $email)->delete();
        session()->forget(['password_reset_email', 'password_reset_verified']);

        return redirect()->route('login')->with('success', 'Password berhasil direset. Silakan login dengan password baru Anda.');
    }

    /**
     * Resend OTP code
     */
    public function resendOtp(Request $request)
    {
        $email = session('password_reset_email');
        
        if (!$email) {
            return back()->withErrors(['email' => 'Session kedaluwarsa.']);
        }

        // Check if user exists
        $user = User::where('email', $email)->first();
        if (!$user) {
            return back()->withErrors(['email' => 'User tidak ditemukan.']);
        }

        // Generate new OTP
        $result = PasswordReset::createOTP($email);
        $otp = $result['otp'];

        // Send email
        try {
            Mail::to($email)->send(new PasswordResetMail($otp, $user->name));
            return back()->with('success', 'Kode OTP baru telah dikirim ke email Anda');
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Resend password reset mail failed: ' . $e->getMessage());
            return back()->withErrors(['email' => 'Gagal mengirim email. Silakan coba lagi.']);
        }
    }
}
