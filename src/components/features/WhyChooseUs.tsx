import React from 'react';

export const WhyChooseUs: React.FC = () => {
    return (
        <section className="py-12 md:py-20 bg-slate-50 border-t border-slate-200">
            <div className="max-w-7xl mx-auto px-6 sm:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-black text-[#0f172a] tracking-tight mb-2">
                            The Admission <span className="text-[#ea580c] relative inline-block">
                                Jatra
                                <span className="absolute -bottom-1 left-0 w-full h-1.5 bg-[#ea580c]/20 rounded-full"></span>
                            </span> Difference
                        </h2>
                        <p className="text-slate-500 font-medium max-w-xl">We combine data science with experienced human mentors to eliminate the guesswork from your college admissions.</p>
                    </div>
                    <a href="/#counsellors" className="hidden md:inline-flex bg-white border border-slate-200 hover:border-slate-300 text-slate-800 px-6 py-3 rounded-xl font-bold transition-all shadow-sm items-center gap-2">
                        Meet the Experts
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </a>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Large Feature 1 */}
                    <div className="md:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <span className="text-9xl">👨‍💼</span>
                        </div>
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-2xl mb-6 border border-slate-200">
                            👨‍💼
                        </div>
                        <h3 className="text-xl font-black text-[#0f172a] mb-3">Verified Tier-1 Experts</h3>
                        <p className="text-slate-500 leading-relaxed font-medium max-w-md">
                            Work with veteran counsellors who have successfully navigated thousands of complex admission scenarios. No rookies, just proven strategists.
                        </p>
                    </div>

                    {/* Small Feature 1 */}
                    <div className="bg-[#303552] p-8 rounded-2xl border border-slate-700 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden text-white">
                        <div className="absolute -right-4 -bottom-4 opacity-10">
                            <span className="text-8xl">🎯</span>
                        </div>
                        <div className="w-12 h-12 bg-slate-700/50 rounded-xl flex items-center justify-center text-2xl mb-6 border border-slate-600">
                            🎯
                        </div>
                        <h3 className="text-xl font-black mb-3">Precision AI Predictions</h3>
                        <p className="text-slate-300 leading-relaxed font-medium text-sm">
                            Our algorithm cross-references your percentile against 5 years of historical CAP round cutoffs instantly.
                        </p>
                    </div>

                    {/* Small Feature 2 */}
                    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                        <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-2xl mb-6 border border-orange-100">
                            📑
                        </div>
                        <h3 className="text-xl font-black text-[#0f172a] mb-3">Custom Option Forms</h3>
                        <p className="text-slate-500 leading-relaxed font-medium text-sm">
                            We sequence your preference list to maximize college prestige and branch outcome algebraically.
                        </p>
                    </div>

                    {/* Large Feature 2 */}
                    <div className="md:col-span-2 bg-[#ea580c] p-8 rounded-2xl border border-orange-600 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden text-white">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-10 blur-xl">
                            <div className="w-64 h-64 bg-white rounded-full"></div>
                        </div>
                        <div className="relative z-10">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl mb-6 backdrop-blur-sm border border-white/30">
                                🤝
                            </div>
                            <h3 className="text-xl font-black mb-3 text-white">End-to-End Absolute Handholding</h3>
                            <p className="text-orange-100 leading-relaxed font-medium max-w-lg mb-6">
                                We remain by your side from the day you sign up until you submit your physical documents at the allotted college. Total peace of mind.
                            </p>
                            <a href="tel:+910000000000" className="inline-block bg-white text-[#ea580c] px-6 py-2.5 rounded-lg font-bold shadow-sm hover:scale-105 transition-transform text-sm">
                                Call for Free Consultation
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
