import React, { useState, useEffect } from 'react';
import { Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import GuestLayout from '@/Layouts/GuestLayout';
import { Lock, RefreshCw } from 'lucide-react';

export default function ResetPasswordOtp({ email, remaining_seconds }) {
    const [timeLeft, setTimeLeft] = useState(remaining_seconds || 0);
    const { data, setData, post, processing, errors } = useForm({
        otp: '',
    });

    const { post: resendPost, processing: resendProcessing } = useForm();

    // Sync state with prop when it changes (e.g. on refresh)
    useEffect(() => {
        if (remaining_seconds !== undefined) {
            setTimeLeft(remaining_seconds);
        }
    }, [remaining_seconds]);

    // Countdown timer
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 0) {
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/reset-password-otp');
    };

    const handleResend = () => {
        resendPost('/resend-reset-otp', {
            onSuccess: () => {
                setTimeLeft(600); // Reset timer to 10 minutes on resend
            },
        });
    };

    const handleOtpChange = (e) => {
        const value = e.target.value.replace(/\D/g, '').slice(0, 6);
        setData('otp', value);
    };

    return (
        <GuestLayout title="Verifikasi OTP - Reset Password">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8"
            >
                <div className="max-w-md w-full">
                    {/* Logo */}
                    <div className="text-center mb-8">
                        <Link href="/" className="inline-block">
                            <h1 className="text-4xl font-bold text-sky-600">BrevetIn</h1>
                        </Link>
                        <p className="mt-2 text-gray-600">Verifikasi Kode OTP</p>
                    </div>

                    {/* Verification Card */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                        {/* Lock Icon */}
                        <div className="flex justify-center mb-6">
                            <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center">
                                <Lock className="w-10 h-10 text-amber-600" />
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
                            Cek Email Anda
                        </h2>
                        <p className="text-center text-gray-600 mb-6">
                            Kami telah mengirim kode OTP 6 digit ke:<br />
                            <span className="font-semibold text-amber-600">{email}</span>
                        </p>

                        {/* Timer */}
                        <div className="text-center mb-6">
                            <p className="text-sm text-gray-500 mb-2">Kode akan kedaluwarsa dalam:</p>
                            <p className={`text-3xl font-bold ${timeLeft <= 60 ? 'text-red-600' : 'text-amber-600'}`}>
                                {formatTime(timeLeft)}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* OTP Input */}
                            <div>
                                <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2 text-center">
                                    Masukkan Kode OTP
                                </label>
                                <input
                                    id="otp"
                                    type="text"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    value={data.otp}
                                    onChange={handleOtpChange}
                                    className="block w-full px-4 py-4 text-center text-3xl font-bold tracking-[0.5em] border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                                    placeholder="000000"
                                    maxLength={6}
                                    required
                                />
                                {errors.otp && <p className="mt-2 text-sm text-red-600 text-center">{errors.otp}</p>}
                            </div>

                            {/* Verify Button */}
                            <button
                                type="submit"
                                disabled={processing || data.otp.length !== 6}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02]"
                            >
                                {processing ? 'Memverifikasi...' : 'Verifikasi OTP'}
                            </button>
                        </form>

                        {/* Resend */}
                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600 mb-2">
                                Tidak menerima kode?
                            </p>
                            <button
                                onClick={handleResend}
                                disabled={resendProcessing || timeLeft > 540} // Can resend after 1 minute
                                className="inline-flex items-center text-sm font-medium text-amber-600 hover:text-amber-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <RefreshCw className={`w-4 h-4 mr-1 ${resendProcessing ? 'animate-spin' : ''}`} />
                                Kirim Ulang Kode
                            </button>
                            {timeLeft > 540 && (
                                <p className="text-xs text-gray-500 mt-1">
                                    (Tersedia dalam {formatTime(timeLeft - 540)})
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Back Link */}
                    <div className="mt-6 text-center">
                        <Link href="/forgot-password" className="text-sm text-gray-600 hover:text-sky-600 transition-colors">
                            ← Kembali
                        </Link>
                    </div>
                </div>
            </motion.div>
        </GuestLayout>
    );
}
