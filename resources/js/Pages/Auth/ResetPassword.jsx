import React, { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import GuestLayout from '@/Layouts/GuestLayout';
import { Lock, Eye, EyeOff, CheckCircle } from 'lucide-react';

export default function ResetPassword({ email }) {
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState({ level: 0, text: '', color: '' });

    const { data, setData, post, processing, errors } = useForm({
        password: '',
        password_confirmation: '',
    });

    // Calculate password strength
    const calculatePasswordStrength = (password) => {
        if (!password) {
            return { level: 0, text: '', color: '' };
        }

        let strength = 0;

        // Length check
        if (password.length >= 8) strength += 1;
        if (password.length >= 12) strength += 1;

        // Uppercase check
        if (/[A-Z]/.test(password)) strength += 1;

        // Lowercase check
        if (/[a-z]/.test(password)) strength += 1;

        // Number check
        if (/[0-9]/.test(password)) strength += 1;

        // Symbol check
        if (/[@$!%*#?&]/.test(password)) strength += 1;

        // Determine strength level
        if (strength <= 2) {
            return { level: 1, text: 'Lemah', color: 'bg-red-500' };
        } else if (strength <= 4) {
            return { level: 2, text: 'Sedang', color: 'bg-yellow-500' };
        } else {
            return { level: 3, text: 'Kuat', color: 'bg-green-500' };
        }
    };

    const handlePasswordChange = (e) => {
        const newPassword = e.target.value;
        setData('password', newPassword);
        setPasswordStrength(calculatePasswordStrength(newPassword));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/reset-password');
    };

    return (
        <GuestLayout title="Reset Password - BrevetIn">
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
                        <p className="mt-2 text-gray-600">Buat Password Baru</p>
                    </div>

                    {/* Card */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                        {/* Success Icon */}
                        <div className="flex justify-center mb-6">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
                            OTP Terverifikasi
                        </h2>
                        <p className="text-center text-gray-600 mb-6">
                            Silakan buat password baru untuk akun:<br />
                            <span className="font-semibold text-sky-600">{email}</span>
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Password Field */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                    Password Baru
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={handlePasswordChange}
                                        className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                                        placeholder="••••••••"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        ) : (
                                            <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        )}
                                    </button>
                                </div>

                                {/* Password Strength Indicator */}
                                {data.password && (
                                    <div className="mt-2">
                                        <div className="flex items-center gap-2 mb-1">
                                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full transition-all duration-300 ${passwordStrength.color}`}
                                                    style={{ width: `${(passwordStrength.level / 3) * 100}%` }}
                                                ></div>
                                            </div>
                                            <span className={`text-xs font-medium ${passwordStrength.level === 1 ? 'text-red-600' :
                                                passwordStrength.level === 2 ? 'text-yellow-600' :
                                                    'text-green-600'
                                                }`}>
                                                {passwordStrength.text}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {/* Password Requirements */}
                                <div className="mt-2 text-xs text-gray-600">
                                    <p className="font-medium mb-1">Password harus:</p>
                                    <ul className="space-y-0.5 ml-4">
                                        <li className={data.password.length >= 8 ? 'text-green-600' : ''}>
                                            • Minimal 8 karakter
                                        </li>
                                        <li className={/[A-Z]/.test(data.password) ? 'text-green-600' : ''}>
                                            • Minimal 1 huruf besar
                                        </li>
                                        <li className={/[@$!%*#?&]/.test(data.password) ? 'text-green-600' : ''}>
                                            • Minimal 1 simbol (@$!%*#?&)
                                        </li>
                                    </ul>
                                </div>

                                {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                            </div>

                            {/* Password Confirmation Field */}
                            <div>
                                <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700 mb-2">
                                    Konfirmasi Password Baru
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="password_confirmation"
                                        type={showPasswordConfirmation ? 'text' : 'password'}
                                        value={data.password_confirmation}
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                                        placeholder="••••••••"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    >
                                        {showPasswordConfirmation ? (
                                            <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        ) : (
                                            <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] mt-2"
                            >
                                {processing ? 'Memproses...' : 'Reset Password'}
                            </button>
                        </form>
                    </div>

                    {/* Back to Home */}
                    <div className="mt-8 text-center">
                        <Link href="/" className="text-sm text-gray-600 hover:text-sky-600 transition-colors">
                            ← Kembali ke beranda
                        </Link>
                    </div>
                </div>
            </motion.div>
        </GuestLayout>
    );
}
