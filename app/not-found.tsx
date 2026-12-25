import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/sections/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#060608] text-[#F5F5F7] flex flex-col overflow-x-clip">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-5 sm:px-6 py-20">
        <div className="max-w-lg w-full text-center bg-[#0E1015] border border-white/[0.08] rounded-2xl p-8 sm:p-10">
          <div className="inline-flex items-center justify-center font-mono text-xs uppercase tracking-[0.16em] text-[#4F7DF3] bg-[#4F7DF3]/10 border border-[#4F7DF3]/25 rounded-full px-3.5 py-1 mb-5">
            404 · NOT FOUND
          </div>

          <h1 className="font-heading font-semibold text-3xl sm:text-4xl tracking-tight text-[#F5F5F7]">
            This page doesn&apos;t exist.
          </h1>
          <p className="font-body text-sm sm:text-base text-[#8A8F98] mt-3 leading-relaxed">
            The link may have moved or been mistyped. Head back to Ather Labs to explore our builds and services.
          </p>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-[#F5F5F7] text-[#060608] font-body text-sm font-medium rounded-full px-6 py-3 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 transition-all"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              <span>Return to Ather Labs</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
