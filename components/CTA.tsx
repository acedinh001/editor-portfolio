'use client';

import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-32">
      <div className="max-w-4xl mx-auto text-center">
        <div className="p-12 md:p-16 rounded-2xl border border-white/10 bg-gradient-to-br from-[#111111] to-[#0B0B0B] relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(168,224,99,0.1),transparent_50%)]" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Ready to Bring Your Vision to Life?
            </h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Let's create something extraordinary together. Get in touch to discuss your next project.
            </p>
            <button className="px-10 py-5 bg-[#A8E063] hover:bg-[#9AD054] text-black text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105 inline-flex items-center gap-3 shadow-lg shadow-[#A8E063]/20">
              Start Your Project
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
