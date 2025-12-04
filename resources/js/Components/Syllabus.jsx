import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Calculator, Landmark, PieChart, ScrollText } from 'lucide-react';

const syllabusA = [
    { title: 'Kitab Undang-undang Perpajakan A', icon: BookOpen },
    { title: 'PBB dan BPHTB', icon: Landmark },
    { title: 'Pajak Penghasilan Orang Pribadi (Teori)', icon: Calculator },
    { title: 'Pajak Penghasilan Orang Pribadi (SPT)', icon: FileText },
    { title: 'Pajak Pertambahan Nilai (Teori) A', icon: PieChart },
    { title: 'Pajak Pertambahan Nilai (SPT) A', icon: ScrollText },
];

const syllabusB = [
    { title: 'Kitab Undang-undang Perpajakan B', icon: BookOpen },
    { title: 'Pajak Pertambahan Nilai (Teori) B', icon: PieChart },
    { title: 'Pajak Pertambahan Nilai (SPT) B', icon: ScrollText },
    { title: 'Pajak Penghasilan Potongan Pungut', icon: Calculator },
    { title: 'Akuntansi Pajak', icon: Landmark },
];

export default function Syllabus() {
    return (
        <div id="syllabus" className="py-24 sm:py-32 bg-sky-50 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 opacity-10">
                <div className="w-64 h-64 rounded-full bg-blue-400 blur-3xl"></div>
            </div>
            <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 opacity-10">
                <div className="w-64 h-64 rounded-full bg-sky-400 blur-3xl"></div>
            </div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
                <div className="mx-auto max-w-2xl lg:text-center mb-16">
                    <motion.h2
                        className="text-base font-semibold leading-7 text-sky-600"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        Materi Pembelajaran
                    </motion.h2>
                    <motion.p
                        className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        Kurikulum & Silabus
                    </motion.p>
                    <motion.p
                        className="mt-6 text-lg leading-8 text-gray-600"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        Materi disusun secara komprehensif mencakup teori dan praktik untuk memastikan penguasaan menyeluruh.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {/* Brevet A Card */}
                    <motion.div
                        className="bg-white rounded-3xl p-8 shadow-lg border border-sky-100 hover:shadow-xl transition-shadow duration-300"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold text-xl">A</div>
                            <h3 className="text-2xl font-bold text-gray-900">Materi Brevet A</h3>
                        </div>
                        <ul className="space-y-4">
                            {syllabusA.map((item, index) => (
                                <motion.li
                                    key={index}
                                    className="flex items-start gap-3"
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 * index }}
                                >
                                    <div className="mt-1 p-1 bg-blue-50 rounded-lg">
                                        <item.icon className="w-4 h-4 text-blue-600" />
                                    </div>
                                    <span className="text-gray-700 font-medium">{item.title}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Brevet B Card */}
                    <motion.div
                        className="bg-white rounded-3xl p-8 shadow-lg border border-sky-100 hover:shadow-xl transition-shadow duration-300"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-sky-600 font-bold text-xl">B</div>
                            <h3 className="text-2xl font-bold text-gray-900">Materi Brevet B</h3>
                        </div>
                        <ul className="space-y-4">
                            {syllabusB.map((item, index) => (
                                <motion.li
                                    key={index}
                                    className="flex items-start gap-3"
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 * index }}
                                >
                                    <div className="mt-1 p-1 bg-sky-50 rounded-lg">
                                        <item.icon className="w-4 h-4 text-sky-600" />
                                    </div>
                                    <span className="text-gray-700 font-medium">{item.title}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
