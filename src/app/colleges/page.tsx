import React from 'react';
import { Heading } from '@/components/ui/Heading';
import { Subheading } from '@/components/ui/Subheading';
import { CollegeFilters } from '@/components/student/CollegeFilters';
import { CollegeTable } from '@/components/student/CollegeTable';
import { getColleges } from '@/actions/colleges';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const dynamic = 'force-dynamic';

export default async function CollegesPage(props: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const searchParams = await props.searchParams;
    const page = Number(searchParams.page) || 1;
    const search = searchParams.search as string;
    const district = searchParams.district as string;
    const university = searchParams.university as string;
    const status = searchParams.status as string;

    const { data: colleges, total, totalPages } = await getColleges(page, 15, {
        search,
        district,
        university,
        status
    });

    return (
        <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
            <Navbar user={null as any} />
            <main className="flex-1 w-full pt-8 pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-10 mt-6">
                        <span className="text-slate-600 font-bold tracking-widest uppercase text-[10px] mb-2 block">Our Database</span>
                        <h1 className="text-3xl sm:text-4xl font-black text-[#020617] tracking-tight mb-4">College <span className="text-[#ea580c]">Directory</span></h1>
                        <p className="text-slate-500 max-w-2xl mx-auto text-sm">Browse through our extensive database of engineering colleges in Maharashtra. Use the filters to refine your search.</p>
                    </div>

                    <CollegeFilters />

                    <CollegeTable
                        colleges={colleges}
                        currentPage={page}
                        totalPages={totalPages}
                    />
                </div>
            </main>
            <Footer />
        </div>
    );
}
