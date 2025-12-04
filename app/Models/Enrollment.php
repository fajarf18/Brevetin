<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Enrollment extends Model
{
    protected $fillable = [
        'user_id',
        'course_package_id',
        'amount',
        'status',
        'payment_status',
        'payment_method',
        'payment_proof',
        'enrolled_at',
        'expires_at',
        'subdomain_url',
    ];

    protected $casts = [
        'enrolled_at' => 'datetime',
        'expires_at' => 'datetime',
    ];

    /**
     * Get the user that owns the enrollment
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the course package
     */
    public function coursePackage()
    {
        return $this->belongsTo(CoursePackage::class);
    }

    /**
     * Check if enrollment is paid
     */
    public function isPaid(): bool
    {
        return $this->payment_status === 'paid';
    }

    /**
     * Check if enrollment is still active
     */
    public function isActive(): bool
    {
        return $this->isPaid() && $this->expires_at && $this->expires_at->isFuture();
    }

    /**
     * Scope to get only paid enrollments
     */
    public function scopePaid($query)
    {
        return $query->where('payment_status', 'paid');
    }

    /**
     * Scope to get only active enrollments
     */
    public function scopeActive($query)
    {
        return $query->where('payment_status', 'paid')
                     ->where('expires_at', '>', now());
    }
}
