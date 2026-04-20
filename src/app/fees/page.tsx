import React from 'react';
import { getCollegeFees } from '@/actions/fees';
import FeeCard from '@/components/fees/FeeCard';
import { Button } from '@/components/ui/Button'; 
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

import SearchBar from '@/components/fees/SearchBar';

// Main Page Component
export default async function FeesPage(props: {
    searchParams?: Promise<{ query?: string; page?: string }>;
}) {
    const searchParams = await props.searchParams;
    const query = searchParams?.query || '';
    const currentPage = Number(searchParams?.page) || 1;

    const { data: fees, totalPages } = await getCollegeFees(currentPage, query);

    return (
        <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
            <Navbar user={null as any} />
            <main className="flex-1 w-full pt-8 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-10 mt-6">
                        <span className="text-slate-600 font-bold tracking-widest uppercase text-[10px] mb-2 block">Financial Info</span>
                        <h1 className="text-3xl sm:text-4xl font-black text-[#020617] tracking-tight mb-4">College <span className="text-[#ea580c]">Fees</span> Structure</h1>
                        <p className="text-slate-500 max-w-2xl mx-auto text-sm">Browse our comprehensive database of college fee structures. Use the search to find specifics.</p>
                    </div>

                    <SearchBar />

                    {fees.length === 0 ? (
                        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm mt-8">
                            <p className="text-slate-500 font-medium">No fee structures found.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
                            {fees.map((fee) => (
                                <FeeCard key={fee.id} fee={fee} />
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex justify-center gap-2 mt-12 bg-white w-max mx-auto p-2 rounded-xl shadow-sm border border-slate-100">
                            {currentPage > 1 && (
                                <Link href={`/fees?query=${query}&page=${currentPage - 1}`}>
                                    <Button variant="outline" size="sm" className="rounded-lg">Previous</Button>
                                </Link>
                            )}
                            <span className="flex items-center px-4 text-sm font-bold text-slate-400">
                                Page <span className="text-slate-700 mx-1">{currentPage}</span> of {totalPages}
                            </span>
                            {currentPage < totalPages && (
                                <Link href={`/fees?query=${query}&page=${currentPage + 1}`}>
                                    <Button variant="outline" size="sm" className="rounded-lg">Next</Button>
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}
