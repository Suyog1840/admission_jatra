import React from 'react';

const stats = [
    { value: '50+', label: 'Verified Counsellors', desc: 'Expert guides across all domains.' },
    { value: '8,400+', label: 'Total Admissions', desc: 'Students secured in tier-1 colleges.' },
    { value: '10,000+', label: 'Option Forms', desc: 'Precision engineered for success.' },
    { value: '10+', label: 'States Covered', desc: 'Pan-India admission expertise.' },
];

export const Achievements: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-white border-t border-slate-200 relative overflow-hidden">
            {/* Grid Pattern Background */}
            <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(to_bottom,white,transparent)] z-0 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    
                    {/* Text Area */}
                    <div className="w-full md:w-1/3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full border border-slate-200 mb-6">
                            <span className="w-2 h-2 rounded-full bg-[#ea580c] animate-pulse"></span>
                            <span className="text-[10px] font-bold tracking-widest uppercase text-slate-600">Our Impact</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-[#0f172a] tracking-tight mb-4 leading-[1.1]">
                            By The <br/> <span className="text-[#303552]">Numbers.</span>
                        </h2>
                        <p className="text-slate-500 font-medium text-sm leading-relaxed mb-6">
                            Thousands of students have secured their dream colleges with Admission Jatra. We don't just predict; we deliver outcomes.
                        </p>
                        <div className="h-1 w-12 bg-[#ea580c]"></div>
                    </div>

                    {/* Stats Grid */}
                    <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {stats.map((stat, index) => (
                            <div key={index} className={`p-8 border border-slate-200 bg-white hover:bg-slate-50 transition-colors group ${index === 0 ? 'rounded-tl-2xl' : ''} ${index === 1 ? 'rounded-tr-2xl' : ''} ${index === 2 ? 'rounded-bl-2xl' : ''} ${index === 3 ? 'rounded-br-2xl' : ''}`}>
                                <h3 className="text-4xl md:text-5xl font-black text-[#303552] mb-1 tracking-tight group-hover:text-[#ea580c] transition-colors relative inline-block">
                                    {stat.value}
                                </h3>
                                <p className="text-sm font-bold text-slate-800 tracking-wide mt-2">
                                    {stat.label}
                                </p>
                                <p className="text-xs font-medium text-slate-500 mt-1">
                                    {stat.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};
