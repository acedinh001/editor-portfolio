'use client';

export default function SocialProof() {
  const brands = [
    'BRAND ONE',
    'BRAND TWO',
    'BRAND THREE',
    'BRAND FOUR',
    'BRAND FIVE',
  ];

  return (
    <section className="px-6 md:px-12 lg:px-24 py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <p className="text-sm text-gray-500 uppercase tracking-wider mb-12 text-center">
          Trusted by leading brands
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="flex items-center justify-center opacity-40 hover:opacity-70 transition-opacity duration-300"
            >
              <span className="text-lg font-semibold tracking-wide">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
