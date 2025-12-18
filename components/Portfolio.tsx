'use client';

import LongFormGrid from './LongFormGrid';
import ShortFormGrid from './ShortFormGrid';

export default function Portfolio() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-32">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Featured Work
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A collection of recent projects showcasing cinematic storytelling and creative editing
          </p>
        </div>

        <div className="space-y-32">
          <div>
            <h3 className="text-3xl font-bold mb-8">Long Form Videos</h3>
            <LongFormGrid />
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-8">Short Form Content</h3>
            <ShortFormGrid />
          </div>
        </div>
      </div>
    </section>
  );
}
