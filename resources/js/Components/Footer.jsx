import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <span className="text-2xl font-bold text-sky-600">BrevetIn</span>
                        <p className="mt-4 text-sm text-gray-500">
                            Platform belajar brevet pajak terpercaya untuk mencetak praktisi perpajakan yang kompeten dan profesional.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-gray-900">Layanan</h3>
                        <ul role="list" className="mt-6 space-y-4">
                            <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-sky-600">Brevet A & B</a></li>
                            <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-sky-600">In-House Training</a></li>
                            <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-sky-600">Konsultasi</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-gray-900">Perusahaan</h3>
                        <ul role="list" className="mt-6 space-y-4">
                            <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-sky-600">Tentang Kami</a></li>
                            <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-sky-600">Karir</a></li>
                            <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-sky-600">Blog</a></li>
                            <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-sky-600">Kontak</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-gray-900">Legal</h3>
                        <ul role="list" className="mt-6 space-y-4">
                            <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-sky-600">Syarat & Ketentuan</a></li>
                            <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-sky-600">Kebijakan Privasi</a></li>
                        </ul>
                        <div className="mt-8 flex space-x-6">
                            <a href="#" className="text-gray-400 hover:text-sky-600">
                                <span className="sr-only">Facebook</span>
                                <Facebook className="h-6 w-6" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-sky-600">
                                <span className="sr-only">Instagram</span>
                                <Instagram className="h-6 w-6" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-sky-600">
                                <span className="sr-only">Twitter</span>
                                <Twitter className="h-6 w-6" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-sky-600">
                                <span className="sr-only">LinkedIn</span>
                                <Linkedin className="h-6 w-6" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-gray-900/10 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-gray-500">&copy; 2025 BrevetIn. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
