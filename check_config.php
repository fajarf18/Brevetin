<?php

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$config = config('mail.mailers.smtp');

echo "HOST: " . $config['host'] . "\n";
echo "PORT: " . $config['port'] . "\n";
echo "USERNAME: " . $config['username'] . "\n";
echo "ENCRYPTION: " . $config['encryption'] . "\n";
