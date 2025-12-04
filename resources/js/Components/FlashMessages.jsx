import React, { useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { CheckCircle, XCircle, AlertCircle, Info } from 'lucide-react';

export default function FlashMessages() {
    const { flash } = usePage().props;
    const [visible, setVisible] = React.useState(false);

    useEffect(() => {
        if (flash?.success || flash?.error || flash?.warning || flash?.info) {
            setVisible(true);
            const timer = setTimeout(() => {
                setVisible(false);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    if (!visible) return null;

    const renderMessage = () => {
        if (flash?.success) {
            return (
                <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg shadow-lg">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <p className="font-medium">{flash.success}</p>
                </div>
            );
        }
        if (flash?.error) {
            return (
                <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg shadow-lg">
                    <XCircle className="w-6 h-6 text-red-600" />
                    <p className="font-medium">{flash.error}</p>
                </div>
            );
        }
        if (flash?.warning) {
            return (
                <div className="flex items-center gap-3 bg-yellow-50 border border-yellow-200 text-yellow-800 px-6 py-4 rounded-lg shadow-lg">
                    <AlertCircle className="w-6 h-6 text-yellow-600" />
                    <p className="font-medium">{flash.warning}</p>
                </div>
            );
        }
        if (flash?.info) {
            return (
                <div className="flex items-center gap-3 bg-blue-50 border border-blue-200 text-blue-800 px-6 py-4 rounded-lg shadow-lg">
                    <Info className="w-6 h-6 text-blue-600" />
                    <p className="font-medium">{flash.info}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-2 duration-300">
            {renderMessage()}
        </div>
    );
}
