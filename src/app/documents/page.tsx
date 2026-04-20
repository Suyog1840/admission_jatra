'use client';

import React from 'react';
import DocumentChecklist from '@/components/dashboard/DocumentChecklist';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function DocumentsPage() {
    return (
        <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
            <Navbar user={null as any} />
            <main className="flex-1 w-full pt-8 pb-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-10 mt-6">
                        <span className="text-slate-600 font-bold tracking-widest uppercase text-[10px] mb-2 block">Preparation</span>
                        <h1 className="text-3xl sm:text-4xl font-black text-[#020617] tracking-tight mb-4">Required <span className="text-[#ea580c]">Documents</span></h1>
                        <p className="text-slate-500 max-w-xl mx-auto text-sm">Keep track of the essential documents you need for your counselling and admission processes.</p>
                    </div>

                    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-xl shadow-slate-200/40">
                        <DocumentChecklist />
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
