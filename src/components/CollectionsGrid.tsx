'use client';

import { useState } from 'react';

interface Collection {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
  color: string;
}

export default function CollectionsGrid() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const collections: Collection[] = [
    {
      id: 1,
      title: 'Rings',
      description: 'Futuristic designs for your fingers',
      image: '/images/cincin-eyes.jpg',
      link: '/collections/rings',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'Bracelets',
      description: 'Wearable art for your wrists',
      image: '/images/gelang-butterfly.jpg',
      link: '/collections/bracelets',
      color: 'from-red-500 to-pink-500',
    },
    {
      id: 3,
      title: 'Necklaces',
      description: 'Statement pieces for bold souls',
      image: '/images/kalung-sun.jpg',
      link: '/collections/necklaces',
      color: 'from-orange-500 to-yellow-500',
    },
    {
      id: 4,
      title: 'Key Chains',
      description: 'Carry style wherever you go',
      image: '/images/keychain-1.jpg',
      link: '/collections/keychains',
      color: 'from-purple-500 to-indigo-500',
    },
  ];

  return (
    <section className="min-h-screen bg-black flex items-center justify-center py-20 px-6 pb-32">
      <div className="max-w-7xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 text-white">
            Explore <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Collections</span>
          </h2>
          <p className="text-lg text-gray-300 font-light leading-relaxed max-w-2xl mx-auto">
            Setiap koleksi adalah perjalanan unik ke masa depan. Pilih kategori favorit Anda dan temukan karya yang sempurna.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((collection) => (
            <a
              key={collection.id}
              href={collection.link}
              className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer"
              onMouseEnter={() => setHoveredId(collection.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${collection.image})` }}
              />
              
              {/* Gradient Overlay */}
              <div 
                className={`absolute inset-0 bg-gradient-to-t ${collection.color} opacity-0 group-hover:opacity-70 transition-opacity duration-500`}
              />
              
              {/* Dark Overlay (default) */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <div className="transform transition-all duration-500 group-hover:translate-y-[-10px]">
                  <h3 className="text-3xl font-bold mb-2 drop-shadow-lg">
                    {collection.title}
                  </h3>
                  <p className={`text-sm text-gray-200 mb-4 transition-all duration-500 ${
                    hoveredId === collection.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}>
                    {collection.description}
                  </p>
                  
                  {/* Arrow Icon */}
                  <div className={`flex items-center space-x-2 transition-all duration-500 ${
                    hoveredId === collection.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}>
                    <span className="text-sm font-semibold">Explore</span>
                    <svg 
                      className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-2" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Border Glow Effect */}
              <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
                hoveredId === collection.id 
                  ? `ring-2 ring-offset-2 ring-offset-[#00026d] bg-gradient-to-r ${collection.color}` 
                  : ''
              }`} style={{ 
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                padding: hoveredId === collection.id ? '2px' : '0px'
              }} />
            </a>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 mb-8">
          <a 
            href="/shop" 
            className="inline-block bg-white text-slate-900 font-bold py-4 px-12 rounded-lg text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
          >
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
}