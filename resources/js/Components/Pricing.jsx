import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const commonFeatures = [
    'Sertifikat resmi pelatihan Brevet A & B',
    'Sertifikasi dari asosiasi profesi teknisi perpajakan indonesia (ATPI)',
    'Trainer profesional bersertifikat dan berpengalaman',
    'Materi pembelajaran lengkap dan mudah dipahami',
    'Kesempatan mengulang ujian tanpa biaya tambahan',
    'Free Konsultasi Pra Ujian - meningkatkan rasa percaya diri saat menghadapi tes',
    'One on One reminder – pengingat langsung secara personal untuk tugas dan ujian',
];

const tiers = [
    {
        name: 'Brevet A & B - Online',
        price: 'Rp 2.750.000',
        description: 'Paket Brevet Pajak A & B dengan pembelajaran online (Live Session via Zoom).',
        features: [
            'KELAS ONLINE (LIVE SESSION VIA ZOOM)',
            '12 Pertemuan',
            'Rekaman kelas & modul',
            'Tanya jawab langsung dengan pemateri',
            
            ...commonFeatures
        ],
        cta: 'Daftar Sekarang',
        mostPopular: true,
    },
    {
        name: 'Brevet A & B - Offline',
        price: 'Rp 4.000.000',
        description: 'Paket Brevet Pajak A & B dengan pembelajaran tatap muka (Offline).',
        features: [
            'Kelas Offline',
            '12 Pertemuan',
            'Modul cetak',
            'Tanya jawab langsung dengan pemateri',
            
            ...commonFeatures
        ],
        cta: 'Daftar Sekarang',
        mostPopular: false,
    },
];

export default function Pricing() {
    return (
        <div id="classes" className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-white to-sky-50">
            {/* Simplified Background Blobs - Optimized for Performance */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40"
                    animate={{
                        y: [0, 20, 0],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-1/4 -left-20 w-72 h-72 bg-sky-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40"
                    animate={{
                        y: [0, -20, 0],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-base font-semibold leading-7 text-sky-600">Investasi Karir</h2>
                        <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                            Kelas Brevet A & B
                        </p>
                    </motion.div>
                    <motion.p
                        className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-gray-600"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        Pilih metode belajar yang sesuai dengan kebutuhan Anda. Dapatkan harga spesial untuk pendaftaran bulan ini.
                    </motion.p>
                </div>

                <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-2 sm:mt-20">
                    {tiers.map((tier, tierIdx) => (
                        <motion.div
                            key={tier.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.4, delay: tierIdx * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="flex flex-col justify-between rounded-3xl bg-white p-8 ring-1 ring-gray-200 xl:p-10 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
                        >

                            <div>
                                <div className="flex items-center justify-between gap-x-4">
                                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-sky-600 transition-colors">
                                        {tier.name}
                                    </h3>
                                </div>
                                <p className="mt-4 text-sm leading-6 text-gray-600">{tier.description}</p>
                                <p className="mt-6 flex items-baseline gap-x-1">
                                    <span className="text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-600">
                                        {tier.price}
                                    </span>
                                </p>
                                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
                                    {tier.features.map((feature, idx) => (
                                        <li key={feature} className="flex gap-x-3">
                                            <div className="flex-none rounded-full bg-sky-50 p-1 text-sky-600">
                                                <Check className="h-4 w-4" aria-hidden="true" />
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <a
                                href="/register"
                                className={`mt-8 block rounded-2xl px-3 py-3 text-center text-sm font-bold leading-6 shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] ${tier.mostPopular
                                    ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white hover:shadow-sky-200'
                                    : 'bg-white text-sky-600 ring-1 ring-inset ring-sky-200 hover:ring-sky-300 hover:bg-sky-50'
                                    }`}
                            >
                                {tier.cta}
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
