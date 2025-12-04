import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Search, CheckCircle, XCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function EnrollmentIndex({ enrollments, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/admin/enrollments', { search, status }, { preserveState: true });
    };

    const updateStatus = (id, newStatus, paymentStatus) => {
        if (confirm(`Are you sure you want to update this enrollment to ${newStatus}?`)) {
            router.patch(`/admin/enrollments/${id}`, {
                status: newStatus,
                payment_status: paymentStatus
            });
        }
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
        <AdminLayout title="Enrollment Management">
            <Head title="Enrollment Management" />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Filters */}
                <motion.div variants={itemVariants} className="bg-white p-4 rounded-3xl shadow-xl shadow-blue-100/50 border border-blue-50/50 mb-6">
                    <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 sm:text-sm transition-all"
                                placeholder="Search by user name or email..."
                            />
                        </div>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="block w-full sm:w-48 pl-3 pr-10 py-2 text-base border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-xl bg-gray-50 focus:bg-white transition-all"
                        >
                            <option value="">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="active">Active</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                        <button
                            type="submit"
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-xl shadow-sm text-white bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
                        >
                            Filter
                        </button>
                    </form>
                </motion.div>

                {/* Enrollments Table */}
                <motion.div variants={itemVariants} className="bg-white shadow-xl shadow-blue-100/50 overflow-hidden rounded-3xl border border-blue-50/50">
                    <div className="overflow-x-auto">
                        {/* Desktop Table View */}
                        <table className="min-w-full divide-y divide-gray-50 hidden md:table">
                            <thead className="bg-gray-50/50">
                                <tr>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Package</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Payment</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-50">
                                {enrollments.data.length > 0 ? (
                                    enrollments.data.map((enrollment) => (
                                        <tr key={enrollment.id} className="hover:bg-blue-50/30 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">{enrollment.user.name}</div>
                                                <div className="text-sm text-gray-500">{enrollment.user.email}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{enrollment.package.name}</div>
                                                <div className="text-xs text-gray-500">
                                                    {new Date(enrollment.created_at).toLocaleDateString('id-ID')}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">
                                                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(enrollment.amount)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                    ${enrollment.status === 'active' ? 'bg-green-100 text-green-800' :
                                                        enrollment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                            'bg-gray-100 text-gray-800'}`}>
                                                    {enrollment.status.charAt(0).toUpperCase() + enrollment.status.slice(1)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                    ${enrollment.payment_status === 'paid' ? 'bg-green-100 text-green-800' :
                                                        enrollment.payment_status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                            'bg-red-100 text-red-800'}`}>
                                                    {enrollment.payment_status.charAt(0).toUpperCase() + enrollment.payment_status.slice(1)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                {enrollment.status === 'pending' && (
                                                    <div className="flex space-x-2">
                                                        <button
                                                            onClick={() => updateStatus(enrollment.id, 'active', 'paid')}
                                                            className="text-green-600 hover:text-green-900"
                                                            title="Approve & Mark Paid"
                                                        >
                                                            <CheckCircle className="w-5 h-5" />
                                                        </button>
                                                        <button
                                                            onClick={() => updateStatus(enrollment.id, 'cancelled', 'failed')}
                                                            className="text-red-600 hover:text-red-900"
                                                            title="Reject"
                                                        >
                                                            <XCircle className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                )}
                                                {enrollment.status === 'active' && (
                                                    <button
                                                        onClick={() => updateStatus(enrollment.id, 'completed', 'paid')}
                                                        className="text-blue-600 hover:text-blue-900"
                                                        title="Mark Completed"
                                                    >
                                                        <CheckCircle className="w-5 h-5" />
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-4 text-center text-sm text-gray-500">
                                            No enrollments found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        {/* Mobile Card View */}
                        <div className="md:hidden">
                            {enrollments.data.length > 0 ? (
                                enrollments.data.map((enrollment) => (
                                    <div key={enrollment.id} className="p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center justify-between mb-3">
                                            <div>
                                                <div className="text-sm font-bold text-gray-900">{enrollment.user.name}</div>
                                                <div className="text-xs text-gray-500">{enrollment.user.email}</div>
                                            </div>
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                ${enrollment.status === 'active' ? 'bg-green-100 text-green-800' :
                                                    enrollment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-gray-100 text-gray-800'}`}>
                                                {enrollment.status.charAt(0).toUpperCase() + enrollment.status.slice(1)}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                                            <div>
                                                <span className="text-xs text-gray-500 block">Package</span>
                                                <span className="text-gray-900 font-medium">{enrollment.package.name}</span>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-xs text-gray-500 block">Amount</span>
                                                <span className="text-gray-900 font-bold">
                                                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(enrollment.amount)}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-50">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                ${enrollment.payment_status === 'paid' ? 'bg-green-100 text-green-800' :
                                                    enrollment.payment_status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-red-100 text-red-800'}`}>
                                                {enrollment.payment_status.charAt(0).toUpperCase() + enrollment.payment_status.slice(1)}
                                            </span>

                                            <div className="flex items-center gap-3">
                                                <span className="text-xs text-gray-400">
                                                    {new Date(enrollment.created_at).toLocaleDateString('id-ID')}
                                                </span>
                                                {enrollment.status === 'pending' && (
                                                    <div className="flex space-x-2">
                                                        <button
                                                            onClick={() => updateStatus(enrollment.id, 'active', 'paid')}
                                                            className="text-green-600 hover:text-green-900"
                                                        >
                                                            <CheckCircle className="w-5 h-5" />
                                                        </button>
                                                        <button
                                                            onClick={() => updateStatus(enrollment.id, 'cancelled', 'failed')}
                                                            className="text-red-600 hover:text-red-900"
                                                        >
                                                            <XCircle className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                )}
                                                {enrollment.status === 'active' && (
                                                    <button
                                                        onClick={() => updateStatus(enrollment.id, 'completed', 'paid')}
                                                        className="text-blue-600 hover:text-blue-900"
                                                    >
                                                        <CheckCircle className="w-5 h-5" />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="px-6 py-8 text-center text-sm text-gray-500">
                                    No enrollments found.
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Pagination */}
                {enrollments.links.length > 3 && (
                    <motion.div variants={itemVariants} className="mt-6 flex justify-center">
                        <div className="flex gap-1">
                            {enrollments.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url}
                                    className={`px-4 py-2 text-sm rounded-md ${link.active
                                        ? 'bg-sky-600 text-white'
                                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                                        } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </AdminLayout>
    );
}
