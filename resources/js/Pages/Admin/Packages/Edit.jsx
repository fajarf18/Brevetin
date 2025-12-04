import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Save, ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PackageEdit({ package: pkg }) {
    const { data, setData, put, processing, errors } = useForm({
        name: pkg.name,
        description: pkg.description,
        price: pkg.price,
        features: pkg.features || [],
        is_active: Boolean(pkg.is_active),
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(`/admin/packages/${pkg.id}`);
    };

    const addFeature = () => {
        setData('features', [...data.features, '']);
    };

    const removeFeature = (index) => {
        const newFeatures = [...data.features];
        newFeatures.splice(index, 1);
        setData('features', newFeatures);
    };

    const updateFeature = (index, value) => {
        const newFeatures = [...data.features];
        newFeatures[index] = value;
        setData('features', newFeatures);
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
        <AdminLayout title={`Edit Package: ${pkg.name}`}>
            <Head title={`Edit ${pkg.name}`} />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-3xl mx-auto"
            >
                <motion.div variants={itemVariants}>
                    <Link href="/admin/packages" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 mb-6 transition-colors group">
                        <ArrowLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
                        Back to Packages
                    </Link>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-white shadow-xl shadow-blue-100/50 rounded-3xl border border-blue-50/50 overflow-hidden">
                    <form onSubmit={handleSubmit} className="p-8 space-y-8">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                            <div className="col-span-2">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Package Name</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-3 px-4 bg-gray-50 focus:bg-white transition-all"
                                    placeholder="e.g. Brevet A & B"
                                />
                                {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name}</p>}
                            </div>

                            <div className="col-span-2">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                                <textarea
                                    rows={3}
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-3 px-4 bg-gray-50 focus:bg-white transition-all"
                                    placeholder="Brief description of the package..."
                                />
                                {errors.description && <p className="mt-2 text-sm text-red-600">{errors.description}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Price (IDR)</label>
                                <div className="relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <span className="text-gray-500 sm:text-sm">Rp</span>
                                    </div>
                                    <input
                                        type="number"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        className="block w-full pl-10 border-gray-200 rounded-xl focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-3 bg-gray-50 focus:bg-white transition-all"
                                        placeholder="0"
                                    />
                                </div>
                                {errors.price && <p className="mt-2 text-sm text-red-600">{errors.price}</p>}
                            </div>

                            <div className="flex items-center h-full pt-8">
                                <label className="flex items-center cursor-pointer group">
                                    <div className="relative">
                                        <input
                                            type="checkbox"
                                            checked={data.is_active}
                                            onChange={(e) => setData('is_active', e.target.checked)}
                                            className="sr-only"
                                        />
                                        <div className={`block w-10 h-6 rounded-full transition-colors ${data.is_active ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                                        <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${data.is_active ? 'translate-x-4' : 'translate-x-0'}`}></div>
                                    </div>
                                    <span className="ml-3 text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">Active Package</span>
                                </label>
                            </div>
                        </div>

                        <div className="border-t border-gray-100 pt-8">
                            <div className="flex justify-between items-center mb-4">
                                <label className="block text-sm font-semibold text-gray-700">Features</label>
                                <button
                                    type="button"
                                    onClick={addFeature}
                                    className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-lg text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors"
                                >
                                    <Plus className="w-3 h-3 mr-1.5" />
                                    Add Feature
                                </button>
                            </div>
                            <div className="space-y-3">
                                {data.features.map((feature, index) => (
                                    <div key={index} className="flex gap-3 group">
                                        <input
                                            type="text"
                                            value={feature}
                                            onChange={(e) => updateFeature(index, e.target.value)}
                                            className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-2.5 px-4 bg-gray-50 focus:bg-white transition-all"
                                            placeholder="Feature description"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeFeature(index)}
                                            className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                            {errors.features && <p className="mt-2 text-sm text-red-600">{errors.features}</p>}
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
