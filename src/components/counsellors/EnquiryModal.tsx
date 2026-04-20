'use client';

import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Heading } from '../ui/Heading';
import { submitEnquiry } from '@/actions/counsellors';

interface EnquiryModalProps {
    isOpen: boolean;
    onClose: () => void;
    counsellorId: string;
    counsellorName: string;
}

export function EnquiryModal({ isOpen, onClose, counsellorId, counsellorName }: EnquiryModalProps) {
    const [formData, setFormData] = useState({
        studentName: '',
        studentContact: '',
        studentEmail: '',
        message: '',
        stream: 'Engineering',
        mhtcetScore: '',
        entranceScore: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');
        
        const form = new FormData();
        form.append('counsellorId', counsellorId);
        form.append('studentName', formData.studentName);
        form.append('studentContact', formData.studentContact);
        form.append('studentEmail', formData.studentEmail);
        form.append('message', formData.message);
        form.append('stream', formData.stream);
        form.append('mhtcetScore', formData.mhtcetScore);
        form.append('entranceScore', formData.entranceScore);

        try {
            const res = await submitEnquiry(form);
            if (res.success) {
                setIsSuccess(true);
            } else {
                setError(res.error || 'Failed to submit enquiry.');
            }
        } catch (err) {
            setError('An unexpected error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        setIsSuccess(false);
        setFormData({ studentName: '', studentContact: '', studentEmail: '', message: '', stream: 'Engineering', mhtcetScore: '', entranceScore: '' });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020617]/50 backdrop-blur-sm transition-all duration-300">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 transform transition-all duration-300 max-h-[95vh] overflow-y-auto">
                {isSuccess ? (
                    <div className="text-center py-6">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <Heading as="h3" className="mb-2 text-[#020617]">Enquiry Submitted!</Heading>
                        <p className="text-gray-500 text-sm mb-6">
                            Thank you for reaching out. <strong>{counsellorName}</strong> will get back to you shortly.
                        </p>
                        <Button
                            onClick={handleClose}
                            className="bg-[#ea580c] hover:bg-[#c2410c] text-white w-full py-3 rounded-xl font-bold"
                        >
                            Confirm
                        </Button>
                    </div>
                ) : (
                    <>
                        <div className="mb-6 text-center">
                            <span className="inline-block bg-orange-100 text-orange-600 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-2">
                                GET IN TOUCH
                            </span>
                            <Heading as="h3" className="text-xl md:text-2xl font-black text-[#020617]">
                                Contact {counsellorName}
                            </Heading>
                        </div>

                        {error && (
                            <div className="mb-4 p-3 bg-red-50 text-red-600 text-xs rounded-xl text-center">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                                    Full Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    required
                                    type="text"
                                    className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all"
                                    placeholder="John Doe"
                                    value={formData.studentName}
                                    onChange={e => setFormData({ ...formData, studentName: e.target.value })}
                                />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                                        Phone No. <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        required
                                        type="tel"
                                        className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all"
                                        placeholder="+91..."
                                        value={formData.studentContact}
                                        onChange={e => setFormData({ ...formData, studentContact: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                                        Email <span className="text-gray-400 font-normal">(Optional)</span>
                                    </label>
                                    <input
                                        type="email"
                                        className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all"
                                        placeholder="you@mail.com"
                                        value={formData.studentEmail}
                                        onChange={e => setFormData({ ...formData, studentEmail: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                                        Stream <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all"
                                        value={formData.stream}
                                        onChange={e => setFormData({ ...formData, stream: e.target.value })}
                                        required
                                    >
                                        <option value="Engineering">Engineering</option>
                                        <option value="Medical">Medical</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                                        MHT-CET % <span className="text-gray-400 font-normal">(Opt)</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all"
                                        placeholder="e.g. 95.5"
                                        value={formData.mhtcetScore}
                                        onChange={e => setFormData({ ...formData, mhtcetScore: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                                        JEE/NEET % <span className="text-gray-400 font-normal">(Opt)</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full p-2.5 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all"
                                        placeholder="e.g. 88.0"
                                        value={formData.entranceScore}
                                        onChange={e => setFormData({ ...formData, entranceScore: e.target.value })}
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                                    Message <span className="text-gray-400 font-normal">(Optional)</span>
                                </label>
                                <textarea
                                    className="w-full p-3 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#ea580c] transition-all resize-none h-20"
                                    placeholder="Write your query here..."
                                    value={formData.message}
                                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                                />
                            </div>

                            <div className="flex gap-3 mt-6 pt-2">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={onClose}
                                    className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-2/3 bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold rounded-xl shadow-lg shadow-orange-900/20 active:scale-95 transition-all"
                                >
                                    {isSubmitting ? 'Sending...' : 'Submit Enquiry'}
                                </Button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}
