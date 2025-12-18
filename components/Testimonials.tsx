'use client';

import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Working with this editor transformed our content strategy. The attention to detail and creative vision exceeded all expectations.",
      author: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechCorp"
    },
    {
      quote: "Exceptional quality and turnaround time. Every project delivered with precision and artistic flair that elevated our brand.",
      author: "Michael Chen",
      role: "Creative Lead",
      company: "Digital Studios"
    },
    {
      quote: "The storytelling ability is unmatched. Our videos now engage audiences in ways we never thought possible.",
      author: "Emily Rodriguez",
      role: "Content Manager",
      company: "MediaHub"
    }
  ];

  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 bg-gradient-to-b from-transparent to-[#111111]/50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Hear from brands and creators I've had the pleasure to work with
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 rounded-xl border border-white/10 bg-[#111111]/50 backdrop-blur-sm hover:border-[#A8E063]/30 transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-[#A8E063] mb-6 opacity-50" />
              <p className="text-gray-300 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="font-semibold text-white">{testimonial.author}</p>
                <p className="text-sm text-gray-500">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
