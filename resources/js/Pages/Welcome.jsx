import React from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import Navbar from '@/Components/Navbar';
import Hero from '@/Components/Hero';
import Features from '@/Components/Features';
import Pricing from '@/Components/Pricing';
import AboutBrevet from '@/Components/AboutBrevet';
import Syllabus from '@/Components/Syllabus';
import Footer from '@/Components/Footer';

import Chatbot from '@/Components/Chatbot';

export default function Welcome() {
    return (
        <GuestLayout title="Kelas Brevet - Platform Belajar Brevet Pajak Online">
            <Navbar />
            <Hero />
            <AboutBrevet />
            <Syllabus />
            <Features />
            <Pricing />
            <Footer />
            <Chatbot />
        </GuestLayout>
    );
}
