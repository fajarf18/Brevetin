<?php

use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo "Testing Email Sending...\n";

try {
    Mail::raw('Test email content', function ($message) {
        $message->to('test@example.com')
                ->subject('Test Email');
    });
    echo "Email sent successfully.\n";
} catch (\Exception $e) {
    echo "Email failed: " . $e->getMessage() . "\n";
    Log::error('Test Script Mail Error: ' . $e->getMessage());
}

echo "Check storage/logs/laravel.log for 'Test Script Mail Error'\n";
