'use client';

import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="max-w-4xl animate-fade-up">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 text-balance">
            Crafting Visual Stories That Captivate
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl">
            Award-winning video editor specializing in cinematic storytelling and dynamic content creation
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-[#A8E063] hover:bg-[#9AD054] text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
              View My Work
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 border border-white/20 hover:border-white/40 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-white/5">
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
