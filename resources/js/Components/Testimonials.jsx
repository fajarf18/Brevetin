import React, { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        name: 'Budi Santoso',
        role: 'Tax Consultant',
        company: 'PT Maju Jaya',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
        content: 'Materi yang diajarkan sangat komprehensif dan mudah dipahami. Saya berhasil lulus ujian brevet dengan nilai memuaskan. Terima kasih BrevetIn!',
        rating: 5,
    },
    {
        name: 'Siti Nurhaliza',
        role: 'Accounting Manager',
        company: 'CV Sejahtera',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
        content: 'Mentor sangat profesional dan responsif dalam menjawab pertanyaan. Platform e-learning yang user-friendly membuat belajar jadi lebih efektif.',
        rating: 5,
    },
    {
        name: 'Ahmad Hidayat',
        role: 'Fresh Graduate',
        company: 'Universitas Indonesia',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
        content: 'Sebagai fresh graduate, kelas ini sangat membantu saya memahami perpajakan dari dasar. Sekarang saya sudah bekerja di konsultan pajak ternama.',
        rating: 5,
    },
    {
        name: 'Dewi Lestari',
        role: 'Entrepreneur',
        company: 'Toko Online Dewi',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
        content: 'Sangat terbantu dalam mengurus perpajakan bisnis saya. Materi praktis dan langsung bisa diterapkan. Highly recommended!',
        rating: 5,
    },
    {
        name: 'Rudi Hermawan',
        role: 'Finance Director',
        company: 'PT Sukses Bersama',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
        content: 'Investasi terbaik untuk karir di bidang perpajakan. Materi up-to-date sesuai regulasi terbaru dan sertifikat yang diakui industri.',
        rating: 5,
    },
    {
        name: 'Linda Wijaya',
        role: 'Tax Staff',
        company: 'Kantor Akuntan Publik',
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
        content: 'Kelas yang sangat terstruktur dengan studi kasus yang relevan. Grup diskusi juga sangat membantu dalam sharing knowledge.',
        rating: 5,
    },
];

export default function Testimonials() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.testimonial-header', {
                scrollTrigger: {
                    trigger: '.testimonial-header',
                    start: 'top 85%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse',
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={sectionRef} id="testimonials" className="bg-gradient-to-b from-white to-sky-50 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="testimonial-header mx-auto max-w-2xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-sky-600">Testimoni</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Apa Kata Alumni Kami?
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Ribuan alumni telah berhasil meningkatkan kompetensi perpajakan mereka bersama BrevetIn.
                    </p>
                </div>

                {/* Horizontal Scrollable Cards */}
                <div className="mt-16 relative">
                    <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide hover:scrollbar-default scroll-smooth">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className="flex-none w-[350px] snap-start bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-16 h-16 rounded-full object-cover"
                                    />
                                    <div>
                                        <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                        <p className="text-xs text-sky-600">{testimonial.company}</p>
                                    </div>
                                </div>

                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>

                                <div className="relative">
                                    <Quote className="absolute -top-2 -left-2 w-8 h-8 text-sky-100" />
                                    <p className="text-gray-700 leading-relaxed relative z-10 pl-4">
                                        {testimonial.content}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Scroll Indicators */}
                    <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-sky-50 to-transparent pointer-events-none"></div>
                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-sky-50 to-transparent pointer-events-none"></div>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-sm text-gray-500">
                        Geser untuk melihat testimoni lainnya →
                    </p>
                </div>
            </div>

            <style jsx>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .scrollbar-default::-webkit-scrollbar {
                    height: 8px;
                }
                .scrollbar-default::-webkit-scrollbar-track {
                    background: #f1f1f1;
                    border-radius: 10px;
                }
                .scrollbar-default::-webkit-scrollbar-thumb {
                    background: #0EA5E9;
                    border-radius: 10px;
                }
            `}</style>
        </div>
    );
}
