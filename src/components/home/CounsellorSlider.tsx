import React from 'react';

// Sample placeholder data for counsellors. You can replace this later with real database entries.
const SAMPLE_COUNSELLORS = [
    {
        id: 1,
        name: "Dr. Priya Sharma",
        expertise: "Medical Admissions (NEET)",
        qualification: "MBBS, 12+ Years Exp.",
        address: "Andheri West, Mumbai",
        phone: "0000000000",
        whatsapp: "0000000000",
        color: "bg-purple-100 text-purple-700",
        initials: "PS"
    },
    {
        id: 2,
        name: "Mr. Rahul Desai",
        expertise: "Engineering (MHT-CET/JEE)",
        qualification: "M.Tech VJTI, 8+ Years Exp.",
        address: "Deccan, Pune",
        phone: "0000000000",
        whatsapp: "0000000000",
        color: "bg-slate-100 text-slate-700",
        initials: "RD"
    },
    {
        id: 3,
        name: "Mrs. Megha Patil",
        expertise: "MBA/MCA Admissions",
        qualification: "MBA IIM-A, 10+ Years Exp.",
        address: "Navi Mumbai, Maharashtra",
        phone: "0000000000",
        whatsapp: "0000000000",
        color: "bg-orange-100 text-orange-700",
        initials: "MP"
    },
    {
        id: 4,
        name: "Dr. Anil Verma",
        expertise: "Pharmacy & Agri",
        qualification: "Ph.D. Education, 15+ Years",
        address: "Nagpur, Maharashtra",
        phone: "0000000000",
        whatsapp: "0000000000",
        color: "bg-green-100 text-green-700",
        initials: "AV"
    }
];

export default function CounsellorSlider() {
    return (
        <section id="counsellors" className="py-16 md:py-24 bg-white relative border-b border-slate-200 overflow-hidden scroll-mt-20">
            {/* Grid Pattern Background */}
            <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(to_bottom,transparent,white)] z-0 pointer-events-none opacity-50"></div>
            
            <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
                
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 animate-fade-in">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full border border-slate-200 mb-4">
                            <span className="text-[10px] font-bold tracking-widest uppercase text-[#ea580c]">Our Experts</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-[#0f172a] tracking-tight">
                            Connect With <br className="hidden md:block" /> <span className="text-[#303552]">Top Counsellors</span>
                        </h2>
                    </div>
                    <p className="text-slate-500 text-sm md:text-base max-w-md font-medium leading-relaxed">
                        Find the perfect mentor to guide you through the complex admission process. Our verified experts handle the strategy so you can focus on yours.
                    </p>
                </div>

                {/* Counsellor Cards Grid (or horizontal scroll on mobile) */}
                <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible">
                    {SAMPLE_COUNSELLORS.map((counsellor) => (
                        <div key={counsellor.id} className="min-w-[280px] sm:min-w-0 bg-white rounded-xl border border-slate-100 shadow-lg shadow-slate-200/50 p-6 snap-center group hover:shadow-xl hover:border-slate-100 transition-all duration-300 flex flex-col h-full">
                            
                            {/* Header: Avatar & Name */}
                            <div className="flex items-center gap-4 mb-5 pb-5 border-b border-slate-50">
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-black shrink-0 ${counsellor.color}`}>
                                    {counsellor.initials}
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#0f172a] group-hover:text-[#303552] transition-colors">{counsellor.name}</h3>
                                    <p className="text-[10px] font-semibold text-slate-400 mt-0.5">{counsellor.qualification}</p>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="space-y-3 mb-6 flex-grow">
                                <div className="flex items-start gap-3">
                                    <span className="text-orange-500 text-sm shrink-0 mt-0.5">⭐</span>
                                    <div>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Specialization</p>
                                        <p className="text-xs font-semibold text-slate-700">{counsellor.expertise}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-slate-500 text-sm shrink-0 mt-0.5">📍</span>
                                    <div>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Office Address</p>
                                        <p className="text-xs font-semibold text-slate-700">{counsellor.address}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-green-500 text-sm shrink-0 mt-0.5">📞</span>
                                    <div>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Direct Line</p>
                                        <p className="text-xs font-semibold text-slate-700">{counsellor.phone}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2 mt-auto">
                                <a 
                                    href={`tel:+91${counsellor.phone}`}
                                    className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 py-3 rounded-xl text-xs font-bold text-center transition-colors border border-slate-200"
                                >
                                    Call
                                </a>
                                <a 
                                    href={`https://wa.me/91${counsellor.whatsapp}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-[2] bg-[#ea580c] hover:bg-[#ea580c] text-white py-3 rounded-xl text-xs font-bold text-center shadow-md shadow-orange-500/20 transition-all hover:-translate-y-0.5"
                                >
                                    Contact Now
                                </a>
                            </div>
                            
                        </div>
                    ))}
                </div>

                <div className="text-center mt-6">
                    <p className="text-xs text-slate-400 font-medium">Looking for a specific expertise? <a href="#" className="text-[#303552] font-bold hover:underline">View all counsellors</a></p>
                </div>

            </div>
            
            <style jsx>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section>
    );
}
