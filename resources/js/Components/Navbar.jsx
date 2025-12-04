import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { auth } = usePage().props;
    const isAuthenticated = auth?.user !== null;

    const smoothScrollTo = (e, targetId) => {
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setIsOpen(false); // Close mobile menu after click
        }
    };

    return (
        <motion.nav
            className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-sky-100"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="flex items-center gap-2 group">
                            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent">
                                BrevetIn
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex space-x-8 items-center">
                        <a href="#about" onClick={(e) => smoothScrollTo(e, '#about')} className="text-gray-600 hover:text-sky-600 transition-colors cursor-pointer font-medium">Tentang Brevet</a>
                        <a href="#syllabus" onClick={(e) => smoothScrollTo(e, '#syllabus')} className="text-gray-600 hover:text-sky-600 transition-colors cursor-pointer font-medium">Silabus</a>
                        <a href="#classes" onClick={(e) => smoothScrollTo(e, '#classes')} className="text-gray-600 hover:text-sky-600 transition-colors cursor-pointer font-medium">Kelas</a>

                        {/* Show Dashboard if logged in, otherwise show Login/Register */}
                        {isAuthenticated ? (
                            <Link href={auth.user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} className="px-5 py-2 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 text-white font-medium hover:shadow-lg hover:shadow-sky-200 transition-all hover:scale-105">
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link href="/login" className="px-5 py-2 rounded-full text-sky-600 font-medium hover:bg-sky-50 transition-colors">
                                    Masuk
                                </Link>
                                <Link href="/register" className="px-5 py-2 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 text-white font-medium hover:shadow-lg hover:shadow-sky-200 transition-all hover:scale-105">
                                    Daftar Sekarang
                                </Link>
                            </>
                        )}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-sky-600 focus:outline-none">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="md:hidden bg-white border-t border-sky-100 overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            <a href="#about" onClick={(e) => smoothScrollTo(e, '#about')} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-sky-600 hover:bg-sky-50 cursor-pointer">Tentang Brevet</a>
                            <a href="#syllabus" onClick={(e) => smoothScrollTo(e, '#syllabus')} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-sky-600 hover:bg-sky-50 cursor-pointer">Silabus</a>
                            <a href="#classes" onClick={(e) => smoothScrollTo(e, '#classes')} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-sky-600 hover:bg-sky-50 cursor-pointer">Kelas</a>

                            <div className="pt-4 flex flex-col space-y-3 px-3">
                                {isAuthenticated ? (
                                    <Link href={auth.user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} className="w-full text-center px-4 py-2.5 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 text-white font-medium hover:shadow-lg">
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link href="/login" className="w-full text-center px-4 py-2.5 rounded-full text-sky-600 font-medium hover:bg-sky-50 border border-sky-100">
                                            Masuk
                                        </Link>
                                        <Link href="/register" className="w-full text-center px-4 py-2.5 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 text-white font-medium hover:shadow-lg">
                                            Daftar Sekarang
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
