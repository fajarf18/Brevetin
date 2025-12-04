import React, { useEffect, useRef } from 'react';
import { BookOpen, Users, Award, Clock, Monitor, FileText } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        name: 'Materi Komprehensif',
        description: 'Materi pembelajaran lengkap mencakup Brevet A & B sesuai peraturan perpajakan terbaru.',
        icon: BookOpen,
    },
    {
        name: 'Mentor Praktisi',
        description: 'Belajar langsung dari praktisi perpajakan yang berpengalaman di bidangnya.',
        icon: Users,
    },
    {
        name: 'Sertifikat Kompetensi',
        description: 'Dapatkan sertifikat resmi setelah menyelesaikan pelatihan dan lulus ujian.',
        icon: Award,
    },
    {
        name: 'Waktu Fleksibel',
        description: 'Akses materi kapan saja dan di mana saja sesuai kecepatan belajarmu.',
        icon: Clock,
    },
    {
        name: 'Platform Modern',
        description: 'Pengalaman belajar yang nyaman dengan platform e-learning yang user-friendly.',
        icon: Monitor,
    },
    {
        name: 'Studi Kasus Riil',
        description: 'Latihan soal dan pembahasan studi kasus nyata untuk pemahaman mendalam.',
        icon: FileText,
    },
];

export default function Features() {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            cardsRef.current.forEach((card, index) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse',
                    },
                    y: 60,
                    opacity: 0,
                    duration: 0.8,
                    delay: index * 0.1,
                    ease: 'power3.out',
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={sectionRef} id="features" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:text-center">
                    <h2 className="text-base text-sky-600 font-semibold tracking-wide uppercase">Keunggulan</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        Kenapa Memilih BrevetIn?
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
                        Kami menyediakan fasilitas terbaik untuk menunjang proses belajar perpajakan Anda.
                    </p>
                </div>

                <div className="mt-20">
                    <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-8 md:gap-y-10">
                        {features.map((feature, index) => (
                            <div
                                key={feature.name}
                                ref={(el) => cardsRef.current[index] = el}
                                className="relative p-6 bg-sky-50 rounded-2xl hover:shadow-lg transition-shadow duration-300"
                            >
                                <dt>
                                    <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-sky-500 text-white">
                                        <feature.icon className="h-6 w-6" aria-hidden="true" />
                                    </div>
                                    <p className="ml-16 text-lg leading-6 font-medium text-gray-900">{feature.name}</p>
                                </dt>
                                <dd className="mt-2 ml-16 text-base text-gray-500">
                                    {feature.description}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
