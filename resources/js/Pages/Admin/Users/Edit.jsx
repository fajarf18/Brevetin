import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Save, ArrowLeft, CheckCircle, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function UserEdit({ user, latest_enrollment }) {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
        email: user.email,
        password: '',
        phone: user.phone || '',
        instansi: user.instansi || '',
        role: user.role,
        is_verified: Boolean(user.email_verified_at),
        payment_status: latest_enrollment ? latest_enrollment.payment_status : '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(`/admin/users/${user.id}`);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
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
                damping: 15
            }
        }
    };

    return (
        <AdminLayout title={`Edit User: ${user.name}`}>
            <Head title={`Edit ${user.name}`} />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-3xl mx-auto"
            >
                <motion.div variants={itemVariants}>
                    <Link href="/admin/users" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 mb-6 transition-colors group">
                        <ArrowLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
                        Back to Users
                    </Link>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-white shadow-xl shadow-blue-100/50 rounded-3xl border border-blue-50/50 overflow-hidden">
                    <form onSubmit={handleSubmit} className="p-8 space-y-8">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                            <div className="col-span-2 sm:col-span-1">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-3 px-4 bg-gray-50 focus:bg-white transition-all"
                                />
                                {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name}</p>}
                            </div>

                            <div className="col-span-2 sm:col-span-1">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-3 px-4 bg-gray-50 focus:bg-white transition-all"
                                />
                                {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
                            </div>

                            <div className="col-span-2 sm:col-span-1">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Password <span className="text-gray-400 font-normal">(Leave blank to keep current)</span></label>
                                <input
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-3 px-4 bg-gray-50 focus:bg-white transition-all"
                                    placeholder="••••••••"
                                />
                                {errors.password && <p className="mt-2 text-sm text-red-600">{errors.password}</p>}
                            </div>

                            <div className="col-span-2 sm:col-span-1">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                                <select
                                    value={data.role}
                                    onChange={(e) => setData('role', e.target.value)}
                                    className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-3 px-4 bg-gray-50 focus:bg-white transition-all"
                                >
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                </select>
                                {errors.role && <p className="mt-2 text-sm text-red-600">{errors.role}</p>}
                            </div>

                            <div className="col-span-2 sm:col-span-1">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                                <input
                                    type="text"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-3 px-4 bg-gray-50 focus:bg-white transition-all"
                                />
                                {errors.phone && <p className="mt-2 text-sm text-red-600">{errors.phone}</p>}
                            </div>

                            <div className="col-span-2 sm:col-span-1">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Institution / Company</label>
                                <input
                                    type="text"
                                    value={data.instansi}
                                    onChange={(e) => setData('instansi', e.target.value)}
                                    className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-3 px-4 bg-gray-50 focus:bg-white transition-all"
                                />
                                {errors.instansi && <p className="mt-2 text-sm text-red-600">{errors.instansi}</p>}
                            </div>

                            <div className="col-span-2 border-t border-gray-100 pt-6 mt-2">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Account Status</h3>
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div className="flex items-center p-4 border border-gray-200 rounded-xl bg-gray-50">
                                        <div className="flex-1">
                                            <label className="text-sm font-medium text-gray-900">Email Verification</label>
                                            <p className="text-sm text-gray-500">Toggle to verify/unverify user email</p>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={data.is_verified}
                                                onChange={(e) => setData('is_verified', e.target.checked)}
                                                className="sr-only peer"
                                            />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                        </label>
                                    </div>

                                    {latest_enrollment ? (
                                        <div className="p-4 border border-gray-200 rounded-xl bg-gray-50">
                                            <label className="block text-sm font-medium text-gray-900 mb-1">Payment Status (Latest Enrollment)</label>
                                            <select
                                                value={data.payment_status}
                                                onChange={(e) => setData('payment_status', e.target.value)}
                                                className="block w-full border-gray-200 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="paid">Paid</option>
                                                <option value="failed">Failed</option>
                                            </select>
                                            <p className="mt-1 text-xs text-gray-500">Updates the status of the most recent enrollment.</p>
                                        </div>
                                    ) : (
                                        <div className="flex items-center p-4 border border-gray-200 rounded-xl bg-gray-50">
                                            <p className="text-sm text-gray-500 italic">No enrollment found for this user.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end pt-6 border-t border-gray-100">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-bold rounded-xl shadow-lg shadow-blue-200 text-white bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-[1.02] active:scale-[0.98]"
                            >
                                <Save className="w-4 h-4 mr-2" />
                                {processing ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </motion.div>
        </AdminLayout>
    );
}
