import React, { useState, useEffect } from 'react';
import { Head, router } from '@inertiajs/react';
import FlashMessages from '@/Components/FlashMessages';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, LogOut, User, Sparkles, TrendingUp, Award, Menu, X } from 'lucide-react';
import Lenis from '@studio-freight/lenis';
import Footer from '@/Components/Footer';

export default function Dashboard({ packages, user }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        // Initialize Lenis smooth scroll
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
            direction: 'vertical',
            smoothTouch: false,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    const handleEnroll = (packageId) => {
        router.post(`/enroll/${packageId}`);
    };

    const handleLogout = () => {
        router.post('/logout');
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12
            }
        }
    };

    const cardVariants = {
        hidden: { scale: 0.95, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15
            }
        },
        hover: {
            y: -5,
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 17
            }
        }
    };

    return (
        <>
            <Head title="Dashboard - BrevetIn" />
            <FlashMessages />

            {/* Modern Gradient Background - Optimized for Performance */}
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50 relative overflow-hidden">
                {/* Simplified Background Blobs */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <motion.div
                        className="absolute -top-20 -right-20 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40"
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
                        className="absolute top-40 -left-20 w-72 h-72 bg-sky-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40"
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

                {/* Navbar - Matching Landing Page Style */}
                <motion.nav
                    className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-sky-100"
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16 items-center">
                            {/* Logo */}
                            <div className="flex-shrink-0 flex items-center">
                                <div className="flex items-center gap-2 group cursor-pointer" onClick={() => router.visit('/')}>
                                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent">
                                        BrevetIn
                                    </span>
                                </div>
                            </div>

                            {/* Desktop Menu */}
                            <div className="hidden md:flex items-center gap-6">
                                <div className="flex items-center gap-3 px-4 py-1.5 bg-blue-50/50 rounded-full border border-blue-100/50">
                                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-sky-600 rounded-full flex items-center justify-center shadow-sm">
                                        <User className="w-4 h-4 text-white" />
                                    </div>
                                    <span className="font-medium text-gray-700 text-sm">{user.name}</span>
                                </div>
                                <motion.button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-red-500 to-rose-600 text-white font-medium shadow-md hover:shadow-lg hover:shadow-red-200 transition-all"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <LogOut className="w-4 h-4" />
                                    Keluar
                                </motion.button>
                            </div>

                            {/* Mobile Menu Button */}
                            <div className="md:hidden flex items-center">
                                <button
                                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                    className="text-gray-600 hover:text-sky-600 focus:outline-none"
                                >
                                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    <AnimatePresence>
                        {isMobileMenuOpen && (
                            <motion.div
                                className="md:hidden bg-white border-t border-sky-100 overflow-hidden"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                            >
                                <div className="px-4 pt-4 pb-6 space-y-4">
                                    <div className="flex items-center gap-3 px-4 py-3 bg-blue-50 rounded-xl">
                                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-sky-600 rounded-full flex items-center justify-center">
                                            <User className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">{user.name}</p>
                                            <p className="text-xs text-gray-500">{user.email}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-50 text-red-600 font-medium hover:bg-red-100 transition-colors"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        Keluar Aplikasi
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.nav>

                {/* Main Content */}
                <motion.div
                    className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Welcome Section */}
                    <motion.div className="text-center mb-16" variants={itemVariants}>
                        <motion.div
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold mb-6 border border-blue-100 shadow-sm"
                            whileHover={{ scale: 1.02 }}
                        >
                            <Award className="w-4 h-4" />
                            Selamat Datang di Dashboard
                        </motion.div>
                        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
                            Pilih Paket <span className="bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent">Kursus Anda</span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                            Mulai perjalanan karir perpajakan Anda dengan materi komprehensif dan mentor berpengalaman.
                        </p>
                    </motion.div>


                    {/* Package Cards */}
                    <motion.div
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto"
                        variants={containerVariants}
                    >
                        {packages.map((pkg, index) => (
                            <motion.div
                                key={pkg.id}
                                variants={cardVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-50px" }}
                                whileHover="hover"
                                className="group relative bg-white rounded-3xl p-8 border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300"
                            >

                                <div className="mb-6">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{pkg.name}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{pkg.description}</p>
                                </div>

                                <div className="mb-8 pb-8 border-b border-gray-100">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-bold text-gray-900">
                                            {new Intl.NumberFormat('id-ID', {
                                                style: 'currency',
                                                currency: 'IDR',
                                                minimumFractionDigits: 0,
                                            }).format(pkg.price)}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-400 mt-2">Akses penuh selama {pkg.duration_days} pertemuan</p>
                                </div>

                                <ul className="space-y-4 mb-8">
                                    {pkg.features && pkg.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
                                            <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <Check className="w-3 h-3 text-blue-600" />
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <motion.button
                                    onClick={() => handleEnroll(pkg.id)}
                                    className="w-full py-3.5 px-6 bg-gradient-to-r from-blue-600 to-sky-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 transition-all"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Daftar Sekarang
                                </motion.button>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Empty State */}
                    {packages.length === 0 && (
                        <motion.div
                            className="text-center py-20"
                            variants={itemVariants}
                        >
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Sparkles className="w-8 h-8 text-gray-400" />
                            </div>
                            <p className="text-lg text-gray-500">Belum ada paket kursus tersedia saat ini.</p>
                        </motion.div>
                    )}
                </motion.div>

                <Footer />
            </div>
        </>
    );
}
