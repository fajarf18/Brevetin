import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Edit, Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PackageIndex({ packages }) {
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
        <AdminLayout title="Package Management">
            <Head title="Package Management" />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
                {packages.map((pkg) => (
                    <motion.div
                        key={pkg.id}
                        variants={itemVariants}
                        whileHover={{ y: -5, transition: { type: "spring", stiffness: 400, damping: 17 } }}
                        className="bg-white overflow-hidden shadow-xl shadow-blue-100/50 rounded-3xl border border-blue-50/50 flex flex-col transition-all hover:shadow-2xl hover:shadow-blue-200/50"
                    >
                        <div className="p-6 flex-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{pkg.name}</h3>
                                    <p className="mt-2 text-sm text-gray-500 leading-relaxed">{pkg.description}</p>
                                </div>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${pkg.is_active
                                    ? 'bg-green-50 text-green-700 border-green-100'
                                    : 'bg-red-50 text-red-700 border-red-100'
                                    }`}>
                                    {pkg.is_active ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                            <div className="mt-6">
                                <span className="text-3xl font-bold text-gray-900 tracking-tight">
                                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(pkg.price)}
                                </span>
                            </div>
                            <div className="mt-6">
                                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Features</h4>
                                <ul className="space-y-3">
                                    {pkg.features.map((feature, index) => (
                                        <li key={index} className="flex items-start text-sm text-gray-600">
                                            <div className="flex-shrink-0 w-5 h-5 bg-blue-50 rounded-full flex items-center justify-center mt-0.5 mr-3">
                                                <Check className="h-3 w-3 text-blue-600" />
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="bg-gray-50/50 px-6 py-4 border-t border-gray-100">
                            <Link
                                href={`/admin/packages/${pkg.id}/edit`}
                                className="w-full flex justify-center items-center px-4 py-2.5 border border-gray-200 shadow-sm text-sm font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 hover:text-blue-600 hover:border-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
                            >
                                <Edit className="w-4 h-4 mr-2" />
                                Edit Package
                            </Link>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </AdminLayout>
    );
}
