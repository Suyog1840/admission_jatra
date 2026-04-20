'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '../ui/Button';
import { Heading } from '../ui/Heading';
import { getCounsellors, createCounsellor, getInquiries, deleteCounsellor, updateInquiryStatus } from '@/actions/counsellors';

interface Counsellor {
    id: string;
    name: string;
    speciality: string;
    experience: string;
    contact: string;
    created_at: string;
}

interface Inquiry {
    id: string;
    student_name: string;
    student_contact: string;
    student_email: string;
    message: string;
    status: string;
    stream: string;
    mhtcet_score: string;
    entrance_score: string;
    created_at: string;
    counsellor_id: string;
    counsellors?: {
        name: string;
    };
}

export const CounsellorsTab = () => {
    const [activeView, setActiveView] = useState<'list' | 'inquiries'>('list');
    const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

    // State
    const [counsellors, setCounsellors] = useState<Counsellor[]>([]);
    const [inquiries, setInquiries] = useState<Inquiry[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        speciality: '',
        experience: '',
        contact: '',
        qualification: '',
        address: '',
        whatsapp: '',
        initials: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const [counsellorsData, inquiriesData] = await Promise.all([
                getCounsellors(),
                getInquiries()
            ]);
            setCounsellors(counsellorsData as any);
            setInquiries(inquiriesData as any);
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    const sortedCounsellors = useMemo(() => {
        return [...counsellors].sort((a, b) => {
            const timeA = new Date(a.created_at).getTime();
            const timeB = new Date(b.created_at).getTime();
            return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
        });
    }, [counsellors, sortOrder]);

    const sortedInquiries = useMemo(() => {
        return [...inquiries].sort((a, b) => {
            const timeA = new Date(a.created_at).getTime();
            const timeB = new Date(b.created_at).getTime();
            return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
        });
    }, [inquiries, sortOrder]);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        const form = new FormData();
        form.append('name', formData.name);
        form.append('speciality', formData.speciality);
        form.append('experience', formData.experience);
        form.append('contact', formData.contact);
        form.append('qualification', formData.qualification);
        form.append('address', formData.address);
        form.append('whatsapp', formData.whatsapp);
        form.append('initials', formData.initials);

        try {
            const res = await createCounsellor(form);
            if (res.success) {
                setIsCreateModalOpen(false);
                setFormData({ name: '', speciality: '', experience: '', contact: '', qualification: '', address: '', whatsapp: '', initials: '' });
                fetchData();
            } else {
                setError(res.error || 'Failed to create counsellor');
            }
        } catch (err) {
            setError('An unexpected error occurred');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteCounsellor = async (id: string, name: string) => {
        if (!confirm(`Are you absolutely sure you want to delete ${name}? This action cannot be undone.`)) return;
        
        try {
            const res = await deleteCounsellor(id);
            if (res.success) {
                fetchData();
            } else {
                alert(`Error deleting counsellor: ${res.error}\nIf there are existing inquiries tied to this counsellor, you cannot delete them directly for audit reasons.`);
            }
        } catch (err) {
            alert('An unexpected error occurred while deleting.');
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            // Optimistic UI Update
            setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status: newStatus } : inq));
            const res = await updateInquiryStatus(id, newStatus);
            if (!res.success) {
                alert('Failed to update status on server.');
                fetchData(); // Rollback on failure
            }
        } catch (err) {
            alert('Failed to update status.');
        }
    };

    return (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 overflow-hidden">
            {/* Header */}
            <div className="flex items-end justify-between mb-6">
                <div>
                    <Heading as="h3" className="mb-2">CRM Management</Heading>
                    <div className="flex gap-4">
                        <button
                            onClick={() => setActiveView('list')}
                            className={`text-[10px] font-black uppercase tracking-widest transition-colors pb-1 border-b-2 ${activeView === 'list' ? 'text-[#303552] border-[#303552]' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                        >
                            Active Counsellors
                        </button>
                        <button
                            onClick={() => setActiveView('inquiries')}
                            className={`text-[10px] font-black uppercase tracking-widest transition-colors pb-1 border-b-2 ${activeView === 'inquiries' ? 'text-[#ea580c] border-[#ea580c]' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                        >
                            Lead Inquiries ({inquiries.length})
                        </button>
                    </div>
                </div>
                
                <div className="flex items-center gap-4">
                    <select
                        className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value as any)}
                    >
                        <option value="newest">Sort: Newest First</option>
                        <option value="oldest">Sort: Oldest First</option>
                    </select>

                    {activeView === 'list' && (
                        <Button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="bg-[#ea580c] hover:bg-[#c2410c] text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-lg shadow-md"
                        >
                            + Add Counsellor
                        </Button>
                    )}
                </div>
            </div>

            {/* Content */}
            {isLoading ? (
                <div className="text-center py-16 text-sm font-bold tracking-widest uppercase text-slate-400 animate-pulse">Loading CRM Data...</div>
            ) : activeView === 'list' ? (
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                    <table className="w-full text-left border-collapse divide-y divide-gray-200 min-w-[800px]">
                        <thead className="bg-slate-50">
                            <tr className="divide-x divide-gray-200">
                                <th className="p-3 text-[10px] font-black text-slate-500 uppercase tracking-widest w-1/4">Counsellor Profile</th>
                                <th className="p-3 text-[10px] font-black text-slate-500 uppercase tracking-widest w-1/6">Speciality</th>
                                <th className="p-3 text-[10px] font-black text-slate-500 uppercase tracking-widest w-1/6">Experience</th>
                                <th className="p-3 text-[10px] font-black text-slate-500 uppercase tracking-widest w-1/6">Direct Contact</th>
                                <th className="p-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center w-[120px]">Joined Date</th>
                                <th className="p-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center w-16">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200 text-sm">
                            {sortedCounsellors.length === 0 ? (
                                <tr><td colSpan={6} className="text-center py-8 text-slate-500">No active counsellors found in database.</td></tr>
                            ) : (
                                sortedCounsellors.map((c) => (
                                    <tr key={c.id} className="hover:bg-slate-50 transition-colors divide-x divide-gray-200 group">
                                        <td className="p-3">
                                            <div className="font-bold text-slate-900">{c.name}</div>
                                            <div className="text-[10px] text-slate-400 mt-1">ID: {c.id.split('-')[0]}...</div>
                                        </td>
                                        <td className="p-3">
                                            <div className="text-xs font-semibold text-slate-700">{c.speciality || '-'}</div>
                                        </td>
                                        <td className="p-3">
                                            <div className="text-xs text-slate-600">{c.experience || '-'}</div>
                                        </td>
                                        <td className="p-3 font-medium text-slate-700">
                                            {c.contact || '-'}
                                        </td>
                                        <td className="p-3 text-center">
                                            <div className="text-xs text-slate-500">{new Date(c.created_at).toLocaleDateString()}</div>
                                        </td>
                                        <td className="p-3 text-center">
                                            <button 
                                                onClick={() => handleDeleteCounsellor(c.id, c.name)}
                                                className="text-gray-300 hover:text-red-500 transition-colors"
                                                title="Delete Counsellor"
                                            >
                                                <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="overflow-x-auto h-[600px] overflow-y-auto border border-gray-200 rounded-lg">
                    <table className="w-full text-left border-collapse divide-y divide-gray-200 min-w-[1000px]">
                        <thead className="bg-[#f8fafc] sticky top-0 z-10 shadow-sm">
                            <tr className="divide-x divide-gray-200">
                                <th className="p-3 text-[10px] font-black text-slate-500 uppercase tracking-widest w-1/5">Lead Status</th>
                                <th className="p-3 text-[10px] font-black text-slate-500 uppercase tracking-widest w-1/4">Student Details</th>
                                <th className="p-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">Academics</th>
                                <th className="p-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">Message context</th>
                                <th className="p-3 text-[10px] font-black text-slate-500 uppercase tracking-widest w-[140px]">Target Expert</th>
                                <th className="p-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right w-[100px]">Timestamp</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200 text-sm">
                            {sortedInquiries.length === 0 ? (
                                <tr><td colSpan={6} className="text-center py-8 text-slate-500">No leads generated yet.</td></tr>
                            ) : (
                                sortedInquiries.map((inq) => (
                                    <tr key={inq.id} className="hover:bg-slate-50 transition-colors divide-x divide-gray-200">
                                        <td className="p-3">
                                            <select 
                                                value={inq.status || 'Pending'} 
                                                onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                                                className={`text-xs font-bold px-2 py-1.5 rounded-lg border focus:ring-2 outline-none w-full ${
                                                    inq.status === 'Resolved' ? 'bg-green-50 text-green-700 border-green-200 focus:ring-green-500' :
                                                    inq.status === 'Contacted' ? 'bg-blue-50 text-blue-700 border-blue-200 focus:ring-blue-500' :
                                                    'bg-yellow-50 text-yellow-700 border-yellow-200 focus:ring-yellow-500'
                                                }`}
                                            >
                                                <option value="Pending">🕒 Pending</option>
                                                <option value="Contacted">📞 Contacted</option>
                                                <option value="Resolved">✅ Resolved</option>
                                            </select>
                                        </td>
                                        <td className="p-3">
                                            <div className="font-bold text-slate-900">{inq.student_name}</div>
                                            <div className="text-[10px] font-medium text-slate-600 mt-0.5 tracking-wide">{inq.student_contact}</div>
                                            {inq.student_email && <div className="text-[10px] text-slate-400 mt-0.5">{inq.student_email}</div>}
                                        </td>
                                        <td className="p-3">
                                            <span className="inline-block bg-slate-100 text-slate-700 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md mb-1.5">
                                                {inq.stream || 'N/A'}
                                            </span>
                                            <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500 font-semibold">
                                                <div>CET: <span className="text-slate-900">{inq.mhtcet_score || '-'}</span></div>
                                                <div>ENT: <span className="text-slate-900">{inq.entrance_score || '-'}</span></div>
                                            </div>
                                        </td>
                                        <td className="p-3">
                                            <div className="text-xs text-slate-600 line-clamp-3" title={inq.message}>{inq.message || <span className="text-slate-400 italic">No message provided</span>}</div>
                                        </td>
                                        <td className="p-3">
                                            <span className="bg-orange-50 text-orange-700 border border-orange-100 px-2 py-1 rounded-md text-[10px] font-bold tracking-wide break-words">
                                                {inq.counsellors?.name || 'Deleted Expert'}
                                            </span>
                                        </td>
                                        <td className="p-3 text-right">
                                            <div className="text-xs font-semibold text-slate-700">{new Date(inq.created_at).toLocaleDateString()}</div>
                                            <div className="text-[9px] text-slate-400">{new Date(inq.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Create Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020617]/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
                        <Heading as="h3" className="mb-6 text-[#020617]">Add New Counsellor</Heading>
                        {error && <div className="mb-4 p-2 bg-red-50 border border-red-100 text-red-600 text-xs rounded-lg">{error}</div>}
                        
                        <form onSubmit={handleCreate} className="space-y-4 max-h-[70vh] overflow-y-auto no-scrollbar pr-2">
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">Full Name</label>
                                <input required type="text" className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">Speciality (e.g., Engineering)</label>
                                <input type="text" className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all" value={formData.speciality} onChange={e => setFormData({ ...formData, speciality: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">Experience (e.g., 5+ Years)</label>
                                <input type="text" className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all" value={formData.experience} onChange={e => setFormData({ ...formData, experience: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">Contact Number</label>
                                <input required type="text" className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all" value={formData.contact} onChange={e => setFormData({ ...formData, contact: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">Qualification (e.g., MBBS)</label>
                                <input type="text" className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all" value={formData.qualification} onChange={e => setFormData({ ...formData, qualification: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">Office Address</label>
                                <input type="text" className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} />
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="col-span-2">
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">WhatsApp No.</label>
                                    <input type="text" className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all" value={formData.whatsapp} onChange={e => setFormData({ ...formData, whatsapp: e.target.value })} />
                                </div>
                                <div className="col-span-1">
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">Initials</label>
                                    <input type="text" placeholder="AB" maxLength={2} className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all text-center" value={formData.initials} onChange={e => setFormData({ ...formData, initials: e.target.value.toUpperCase() })} />
                                </div>
                            </div>
                            
                            {/* Dummy span for padding the bottom of scrolling */}
                            <div className="h-4"></div>
                        </form>
                        
                        <div className="flex gap-3 mt-6 pt-4 border-t border-slate-100">
                            <Button type="button" onClick={() => setIsCreateModalOpen(false)} className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl h-12">Cancel</Button>
                            <Button type="submit" disabled={isSubmitting} onClick={handleCreate} className="w-2/3 bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold rounded-xl active:scale-95 transition-all shadow-lg shadow-orange-500/20 h-12">
                                {isSubmitting ? 'Processing...' : 'Create Counsellor'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
