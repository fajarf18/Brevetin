import React from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Users, CreditCard, TrendingUp, BookOpen, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard({ stats, recent_enrollments }) {
    const statCards = [
        {
            name: 'Total Users',
            value: stats.total_users,
            icon: Users,
            color: 'from-blue-500 to-blue-600',
            bg: 'bg-blue-50',
            text: 'text-blue-600',
            trend: '+12%',
            trendUp: true
        },
        {
            name: 'Total Revenue',
            value: new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(stats.total_revenue),
            icon: TrendingUp,
            color: 'from-emerald-500 to-emerald-600',
            bg: 'bg-emerald-50',
            text: 'text-emerald-600',
            trend: '+8.2%',
            trendUp: true
        },
        {
            name: 'Active Enrollments',
            value: stats.active_enrollments,
            icon: BookOpen,
            color: 'from-violet-500 to-violet-600',
            bg: 'bg-violet-50',
            text: 'text-violet-600',
            trend: '+5%',
            trendUp: true
        },
        {
            name: 'Total Enrollments',
            value: stats.total_enrollments,
            icon: CreditCard,
            color: 'from-orange-500 to-orange-600',
            bg: 'bg-orange-50',
            text: 'text-orange-600',
            trend: '-2%',
            trendUp: false
        },
    ];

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
        <AdminLayout title="Dashboard Overview">
            <Head title="Admin Dashboard" />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-8"
            >
                {/* Stats Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {statCards.map((item) => (
                        <motion.div
                            key={item.name}
                            variants={itemVariants}
                            whileHover={{ y: -5, transition: { type: "spring", stiffness: 400, damping: 17 } }}
                            className="bg-white overflow-hidden shadow-xl shadow-blue-100/50 rounded-3xl border border-blue-50/50"
                        >
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`rounded-2xl p-3 ${item.bg}`}>
                                        <item.icon className={`h-6 w-6 ${item.text}`} aria-hidden="true" />
                                    </div>

                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
                                    <dd className="text-2xl font-bold text-gray-900 mt-1">{item.value}</dd>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Recent Enrollments */}
                <motion.div
                    variants={itemVariants}
                    className="bg-white shadow-xl shadow-blue-100/50 rounded-3xl border border-blue-50/50 overflow-hidden"
                >
                    <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between">
                        <h3 className="text-lg font-bold text-gray-900">Recent Enrollments</h3>
                        <button className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-50">
                            <thead className="bg-gray-50/50">
                                <tr>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Package</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-50">
                                {recent_enrollments.length > 0 ? (
                                    recent_enrollments.map((enrollment) => (
                                        <tr key={enrollment.id} className="hover:bg-blue-50/30 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-sky-600 flex items-center justify-center text-white font-bold text-xs mr-3 shadow-sm">
                                                        {enrollment.user.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-semibold text-gray-900">{enrollment.user.name}</div>
                                                        <div className="text-xs text-gray-500">{enrollment.user.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900 bg-gray-100 px-3 py-1 rounded-full inline-block">
                                                    {enrollment.package.name}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-bold text-gray-900">
                                                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(enrollment.amount)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${enrollment.payment_status === 'paid'
                                                        ? 'bg-green-50 text-green-700 border-green-100'
                                                        : enrollment.payment_status === 'pending'
                                                            ? 'bg-yellow-50 text-yellow-700 border-yellow-100'
                                                            : 'bg-red-50 text-red-700 border-red-100'
                                                    }`}>
                                                    {enrollment.payment_status.charAt(0).toUpperCase() + enrollment.payment_status.slice(1)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {new Date(enrollment.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-8 text-center text-sm text-gray-500">
                                            <div className="flex flex-col items-center justify-center">
                                                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
                                                    <BookOpen className="w-6 h-6 text-gray-300" />
                                                </div>
                                                <p>No enrollments found yet.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </motion.div>
        </AdminLayout>
    );
}
