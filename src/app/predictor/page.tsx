import { SmartPredictor } from '@/components/features/SmartPredictor';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function PredictorPage() {
    return (
        <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
            <Navbar user={null as any} />
            <main className="flex-1 w-full pb-20">
                {/* The SmartPredictor component likely has its own section padding, but we can wrap it if needed */}
                <div className="pt-10">
                    <SmartPredictor />
                </div>
            </main>
            <Footer />
        </div>
    );
}
