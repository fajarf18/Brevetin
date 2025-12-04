<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\EmailVerification;
use App\Mail\OtpMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class VerificationController extends Controller
{
    /**
     * Show the email verification form
     */
    public function show()
    {
        // Try to get email from session first (registration flow)
        $email = session('verification_email');
        
        // If not in session, try to get from authenticated user (login flow)
        if (!$email && Auth::check()) {
            $user = Auth::user();
            if ($user->email_verified_at === null) {
                $email = $user->email;
            }
        }
        
        if (!$email) {
            return redirect()->route('login');
        }

        // Get latest verification
        $verification = EmailVerification::where('email', $email)
            ->whereNull('verified_at')
            ->latest()
            ->first();

        $remaining_seconds = 0;
        if ($verification && !$verification->isExpired()) {
            // Calculate remaining seconds (from now to expires_at)
            // diffInSeconds with false gives absolute value
            $diff = now()->diffInSeconds($verification->expires_at, false);
            $remaining_seconds = (int) max(0, $diff);
        }

        return Inertia::render('Auth/VerifyEmail', [
            'email' => $email,
            'remaining_seconds' => $remaining_seconds
        ]);
    }

    /**
     * Verify the OTP code
     */
    public function verify(Request $request)
    {
        $request->validate([
            'otp' => ['required', 'string', 'size:6'],
        ], [
            'otp.required' => 'Kode OTP wajib diisi',
            'otp.size' => 'Kode OTP harus 6 digit',
        ]);

        $email = session('verification_email');
        
        if (!$email) {
            return back()->withErrors(['otp' => 'Session kedaluwarsa. Silakan daftar ulang.']);
        }

        // Find the latest OTP for this email
        $verification = EmailVerification::where('email', $email)
            ->whereNull('verified_at')
            ->latest()
            ->first();

        if (!$verification) {
            return back()->withErrors(['otp' => 'Kode OTP tidak ditemukan. Silakan minta kode baru.']);
        }

        if ($verification->isExpired()) {
            return back()->withErrors(['otp' => 'Kode OTP sudah kedaluwarsa. Silakan minta kode baru.']);
        }

        // Verify the OTP
        if (!Hash::check($request->otp, $verification->otp_code)) {
            return back()->withErrors(['otp' => 'Kode OTP salah. Silakan coba lagi.']);
        }

        // Mark as verified
        $verification->update(['verified_at' => now()]);

        // Update user email_verified_at
        $user = User::where('email', $email)->first();
        if ($user) {
            $user->update(['email_verified_at' => now()]);
            
            // Clear session
            session()->forget('verification_email');
            
            // Redirect to login page with success message
            return redirect()->route('login')->with('success', 'Email berhasil diverifikasi! Silakan login untuk melanjutkan.');
        }

        return back()->withErrors(['otp' => 'User tidak ditemukan.']);
    }

    /**
     * Resend OTP code
     */
    public function resend(Request $request)
    {
        $email = session('verification_email');
        
        if (!$email) {
            return back()->withErrors(['email' => 'Session kedaluwarsa.']);
        }

        // Check if user exists
        $user = User::where('email', $email)->first();
        if (!$user) {
            return back()->withErrors(['email' => 'User tidak ditemukan.']);
        }

        // Generate new OTP
        $otp = EmailVerification::generateOTP();
        
        // Delete old OTPs for this email
        EmailVerification::where('email', $email)->delete();
        
        // Create new OTP
        EmailVerification::create([
            'email' => $email,
            'otp_code' => Hash::make($otp),
            'expires_at' => now()->addMinutes(10),
        ]);

        // Send email
        try {
            Mail::to($email)->send(new OtpMail($otp, $user->name));
            return back()->with('success', 'Kode OTP baru telah dikirim ke email Anda');
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Mail send failed: ' . $e->getMessage());
            return back()->withErrors(['email' => 'Gagal mengirim email. Silakan coba lagi.']);
        }
    }
}
