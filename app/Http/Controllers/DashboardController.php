<?php

namespace App\Http\Controllers;

use App\Models\CoursePackage;
use App\Models\Enrollment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display user dashboard
     */
    public function index()
    {
        $user = auth()->user();
        
        // Check if user has active enrollment
        $activeEnrollment = Enrollment::where('user_id', $user->id)
            ->where('payment_status', 'paid')
            ->where('expires_at', '>', now())
            ->with('coursePackage')
            ->first();

        if ($activeEnrollment) {
            // User has active enrollment - redirect to LMS
            return redirect('https://' . $activeEnrollment->subdomain_url);
        }

        // User doesn't have enrollment - show available packages
        $packages = CoursePackage::active()->get();

        return Inertia::render('Dashboard', [
            'packages' => $packages,
            'user' => $user,
        ]);
    }

    /**
     * Create pending enrollment (preparation for payment)
     */
    public function enroll(Request $request, $packageId)
    {
        $package = CoursePackage::findOrFail($packageId);
        $user = auth()->user();

        // Check if user already has pending/active enrollment
        $existing = Enrollment::where('user_id', $user->id)
            ->whereIn('payment_status', ['pending', 'paid'])
            ->first();

        if ($existing) {
            return back()->with('error', 'Anda sudah memiliki enrollment aktif atau pending.');
        }

        // Create pending enrollment
        $enrollment = Enrollment::create([
            'user_id' => $user->id,
            'course_package_id' => $package->id,
            'payment_status' => 'pending',
            'subdomain_url' => 'lms.brevetin.com',
        ]);

        // TODO: Redirect to Midtrans payment page
        return redirect()->route('dashboard')->with('success', 'Enrollment berhasil dibuat. Silakan lanjutkan pembayaran.');
    }
}
