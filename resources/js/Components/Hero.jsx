import React, { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const heroRef = useRef(null);
    const headingRef = useRef(null);
    const subheadingRef = useRef(null);
    const ctaRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Initial animation on load
            gsap.from(headingRef.current, {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
            });

            gsap.from(subheadingRef.current, {
                y: 30,
                opacity: 0,
                duration: 1,
                delay: 0.2,
                ease: 'power3.out',
            });

            gsap.from(ctaRef.current, {
                y: 30,
                opacity: 0,
                duration: 1,
                delay: 0.4,
                ease: 'power3.out',
            });

            gsap.from(imageRef.current, {
                x: 100,
                opacity: 0,
                duration: 1.2,
                delay: 0.3,
                ease: 'power3.out',
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={heroRef} className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-gradient-to-b from-sky-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
                    <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-sky-100 text-sky-600 text-sm font-medium mb-6">
                            <span className="flex h-2 w-2 rounded-full bg-sky-600 mr-2"></span>
                            Kelas Brevet Pajak Terpercaya
                        </div>
                        <h1 ref={headingRef} className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
                            <span className="block">Kuasai Perpajakan</span>
                            <span className="block text-sky-600">Dengan Mudah & Praktis</span>
                        </h1>
                        <p ref={subheadingRef} className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                            Platform belajar brevet pajak online dengan materi terupdate, mentor berpengalaman, dan sertifikat resmi. Mulai karir perpajakanmu sekarang.
                        </p>
                        <div ref={ctaRef} className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <a href="#classes" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-sky-600 hover:bg-sky-700 md:py-4 md:text-lg shadow-lg shadow-sky-200 transition-all hover:scale-105">
                                    Lihat Kelas
                                    <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
                                </a>
                            </div>
                            <div className="mt-6 flex items-center gap-4 text-sm text-gray-500 sm:justify-center lg:justify-start">
                                <div className="flex items-center">
                                    <CheckCircle className="h-4 w-4 text-sky-500 mr-1" />
                                    Sertifikat Resmi
                                </div>
                                <div className="flex items-center">
                                    <CheckCircle className="h-4 w-4 text-sky-500 mr-1" />
                                    Materi Update
                                </div>
                                <div className="flex items-center">
                                    <CheckCircle className="h-4 w-4 text-sky-500 mr-1" />
                                    Mentor Ahli
                                </div>
                            </div>
                        </div>
                    </div>
                    <div ref={imageRef} className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
                        <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md">
                            <div className="relative block w-full bg-white rounded-2xl shadow-xl overflow-hidden transform transition-transform hover:scale-[1.02] duration-500">
                                <img
                                    className="w-full"
                                    src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80"
                                    alt="Brevet Class"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                                    <div>
                                        <p className="text-white font-bold text-xl">Kelas Brevet A & B</p>
                                        <p className="text-sky-200 text-sm">Batch Terbaru Dibuka</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-sky-100 blur-3xl opacity-50 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-100 blur-3xl opacity-50 pointer-events-none"></div>
        </div>
    );
}
