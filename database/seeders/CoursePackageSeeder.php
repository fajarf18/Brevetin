<?php

namespace Database\Seeders;

use App\Models\CoursePackage;
use Illuminate\Database\Seeder;

class CoursePackageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Clear existing packages to avoid duplicates
        CoursePackage::query()->delete();

        $commonFeatures = [
            'Sertifikat resmi pelatihan Brevet A & B',
            'Sertifikasi dari asosiasi profesi teknisi perpajakan indonesia (ATPI)',
            'Trainer profesional bersertifikat dan berpengalaman',
            'Materi pembelajaran lengkap dan mudah dipahami',
            'Kesempatan mengulang ujian tanpa biaya tambahan',
            'Free Konsultasi Pra Ujian - meningkatkan rasa percaya diri saat menghadapi tes',
            'One on One reminder – pengingat langsung secara personal untuk tugas dan ujian',
        ];

        $packages = [
            [
                'name' => 'Brevet A & B - Online',
                'description' => 'Paket Brevet Pajak A & B dengan pembelajaran online (Live Session via Zoom).',
                'price' => 2000000,
                'duration_days' => 365,
                'features' => array_merge([
                    'KELAS ONLINE (LIVE SESSION VIA ZOOM)',
                    'Rekaman kelas & modul',
                    'Tanya jawab langsung dengan pemateri',
                ], $commonFeatures),
                'is_active' => true,
            ],
            [
                'name' => 'Brevet A & B - Offline',
                'description' => 'Paket Brevet Pajak A & B dengan pembelajaran tatap muka (Offline).',
                'price' => 3500000,
                'duration_days' => 365,
                'features' => array_merge([
                    'Kelas Offline',
                    'Modul cetak',
                    'Tanya jawab langsung dengan pemateri',
                ], $commonFeatures),
                'is_active' => true,
            ],
        ];

        foreach ($packages as $package) {
            CoursePackage::create($package);
        }
    }
}
