import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, TrendingUp, Award, BookOpen, Briefcase, Scale } from 'lucide-react';

const benefits = [
    {
        title: 'Kepatuhan Pajak',
        description: 'Memenuhi kewajiban perpajakan dengan baik dan benar sesuai regulasi terbaru.',
        icon: CheckCircle,
    },
    {
        title: 'Keterampilan Teknis',
        description: 'Meningkatkan kemampuan menghitung dan melaporkan berbagai jenis pajak secara akurat.',
        icon: TrendingUp,
    },
    {
        title: 'Sertifikasi Resmi',
        description: 'Memperoleh sertifikat yang diakui sebagai bukti kompetensi dan keahlian profesional.',
        icon: Award,
    },
    {
        title: 'Peluang Karir',
        description: 'Memperluas kesempatan kerja di perusahaan bonafit, kantor akuntan, atau sebagai konsultan.',
        icon: Briefcase,
    },
    {
        title: 'Pemahaman Hukum',
        description: 'Memahami dasar hukum dan implikasi perpajakan dari setiap transaksi bisnis.',
        icon: Scale,
    },
];

export default function AboutBrevet() {
    return (
        <div id="about" className="relative py-24 sm:py-32 bg-white overflow-hidden">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <motion.h2
                        className="text-base font-semibold leading-7 text-sky-600"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        Pentingnya Brevet Pajak
                    </motion.h2>
                    <motion.p
                        className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        Apa Itu Brevet dan Mengapa Penting?
                    </motion.p>
                    <motion.p
                        className="mt-6 text-lg leading-8 text-gray-600"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        Brevet pajak adalah pelatihan intensif yang dirancang untuk membekali Anda dengan pengetahuan mendalam dan keahlian praktis di bidang perpajakan. Mengikuti brevet bukan sekadar belajar teori, tetapi investasi strategis untuk meningkatkan nilai profesional Anda di dunia kerja yang kompetitif.
                    </motion.p>
                </div>

                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={benefit.title}
                                className="flex flex-col"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-sky-600">
                                        <benefit.icon className="h-6 w-6 text-white" aria-hidden="true" />
                                    </div>
                                    {benefit.title}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                    <p className="flex-auto">{benefit.description}</p>
                                </dd>
                            </motion.div>
                        ))}
                    </dl>
                </div>
            </div>

            {/* Decorative background element */}
            <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl xl:-top-6" aria-hidden="true">
                <div
                    className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-[#bae6fd] to-[#e0f2fe] opacity-30"
                    style={{
                        clipPath:
                            'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                    }}
                />
            </div>
        </div>
    );
}
