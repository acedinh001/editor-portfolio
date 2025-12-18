'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What types of video projects do you specialize in?",
      answer: "I specialize in a wide range of video content including commercial advertisements, documentaries, social media content, music videos, and corporate presentations. Each project receives a tailored approach to match your brand's vision and goals."
    },
    {
      question: "What is your typical turnaround time?",
      answer: "Project timelines vary depending on complexity and scope. Short-form content typically takes 3-5 business days, while long-form productions may take 1-3 weeks. Rush delivery options are available for urgent projects with prior arrangement."
    },
    {
      question: "Do you provide raw footage or just the final edit?",
      answer: "Standard deliverables include the final edited video in your preferred format and resolution. Raw footage, project files, and alternate versions can be provided upon request for an additional fee."
    },
    {
      question: "How many revision rounds are included?",
      answer: "All projects include up to 3 rounds of revisions to ensure the final product meets your expectations. Additional revisions can be accommodated if needed."
    },
    {
      question: "What software and tools do you use?",
      answer: "I work with industry-standard tools including Adobe Premiere Pro, After Effects, DaVinci Resolve, and various plugins for color grading, VFX, and motion graphics to deliver professional-quality results."
    },
    {
      question: "Can you help with video strategy and planning?",
      answer: "Absolutely! I offer consultation services to help develop your video content strategy, storyboarding, and creative direction to ensure your project achieves its intended impact and reaches your target audience effectively."
    }
  ];

  return (
    <section className="px-6 md:px-12 lg:px-24 py-32">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-400">
            Everything you need to know about working together
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-white/10 rounded-xl overflow-hidden bg-[#111111]/30 backdrop-blur-sm hover:border-white/20 transition-colors duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left"
              >
                <span className="text-lg font-semibold pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-6 h-6 text-[#A8E063] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-8 pb-6 text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
