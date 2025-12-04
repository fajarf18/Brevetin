<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class PasswordReset extends Model
{
    protected $fillable = [
        'email',
        'otp_code',
        'expires_at',
        'verified_at',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
        'verified_at' => 'datetime',
    ];

    /**
     * Generate a random 6-digit OTP code
     */
    public static function generateOTP(): string
    {
        return str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);
    }

    /**
     * Create a new OTP for password reset
     */
    public static function createOTP(string $email): array
    {
        // Delete any existing OTPs for this email
        self::where('email', $email)->delete();

        $otp = self::generateOTP();

        self::create([
            'email' => $email,
            'otp_code' => Hash::make($otp),
            'expires_at' => Carbon::now()->addMinutes(10),
        ]);

        return ['otp' => $otp, 'expires_at' => Carbon::now()->addMinutes(10)];
    }

    /**
     * Check if OTP is expired
     */
    public function isExpired(): bool
    {
        return Carbon::now()->greaterThan($this->expires_at);
    }

    /**
     * Check if OTP is already verified
     */
    public function isVerified(): bool
    {
        return $this->verified_at !== null;
    }

    /**
     * Verify OTP code
     */
    public function verify(string $code): bool
    {
        if ($this->isExpired() || $this->isVerified()) {
            return false;
        }

        if (Hash::check($code, $this->otp_code)) {
            $this->update(['verified_at' => Carbon::now()]);
            return true;
        }

        return false;
    }
}
