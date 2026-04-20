'use client';

import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import { Button } from '../../components/ui/Button';
import { Heading } from '../../components/ui/Heading';
import { Subheading } from '../../components/ui/Subheading';
import { CounsellorsTab } from '../../components/admin/CounsellorsTab';

export default function AdminPage() {
    // Only one tab now, but keeping structure if future CRM tabs are added
    const [activeTab, setActiveTab] = useState<'counsellors'>('counsellors');
    const [refreshKey, setRefreshKey] = useState(0);

    const handleSync = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Top Navigation Bar */}
            <Navbar
                user={{ name: 'System Admin', role: 'admin' } as any}
                onLogout={() => console.log('Logout')}
            />

            {/* Admin Header & Tabs */}
            <div className="bg-white border-b border-gray-100 sticky top-16 z-30">
                <div className="max-w-7xl mx-auto px-6 pt-6 pb-0">

                    {/* Admin Profile & Actions */}
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-[#020617] rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg shadow-gray-200">
                                A
                            </div>
                            <div>
                                <Heading as="h1" className="text-lg leading-tight">System Admin</Heading>
                                <Subheading>Global Control Terminal</Subheading>
                            </div>
                        </div>
                        <Button
                            onClick={handleSync}
                            className="bg-[#303552] hover:bg-[#1e3a8a] text-white text-[10px] font-black uppercase tracking-widest px-6 py-2.5 rounded-xl shadow-lg shadow-slate-900/20 active:scale-95 transition-all"
                        >
                            Global Sync
                        </Button>
                    </div>

                    {/* Tags Navigation (Simplified) */}
                    <div className="flex items-center gap-8 mt-6 overflow-x-auto no-scrollbar">
                        <button
                            onClick={() => setActiveTab('counsellors')}
                            className={`pb-4 text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === 'counsellors'
                                ? 'text-[#303552] border-b-2 border-[#303552]'
                                : 'text-gray-300 hover:text-gray-500'
                                }`}
                        >
                            Counsellors CRM
                        </button>
                        {/* More CRM modules can be added here in the future effortlessly */}
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {activeTab === 'counsellors' && <CounsellorsTab key={refreshKey} />}
            </main>
        </div>
    );
}
