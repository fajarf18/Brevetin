<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('enrollments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('course_package_id')->constrained()->onDelete('cascade');
            $table->enum('payment_status', ['pending', 'paid', 'expired'])->default('pending');
            $table->string('payment_method')->nullable(); // For Midtrans integration
            $table->string('payment_proof')->nullable(); // Transaction ID
            $table->timestamp('enrolled_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->string('subdomain_url')->default('lms.brevetin.com'); // LMS subdomain
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('enrollments');
    }
};
