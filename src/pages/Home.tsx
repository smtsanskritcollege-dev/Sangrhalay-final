import React from 'react';
import { Link } from 'react-router-dom';
import { Landmark, Library, ArrowRight, BookOpen } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="py-12 md:py-24 px-5 md:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6 z-10 relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container border border-border-subtle rounded-lg w-fit">
              <Landmark className="w-4 h-4 text-heritage-burgundy" />
              <span className="font-display text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Seth Shri Surajmal Taparia E-Granthalay Archive</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-on-surface text-balance leading-tight tracking-tight">
              The Global Legacy of Knowledge <br /><span className="text-heritage-burgundy">Preserved for the Ages</span>
            </h1>
            <p className="font-sans text-lg text-on-surface-variant max-w-md leading-relaxed">
              Explore rare manuscripts, historical books, ancient Sanskrit texts, and meticulously preserved digital archives from anywhere in the world.
            </p>
          </div>
          <div className="lg:col-span-7 h-[500px] w-full relative rounded-xl overflow-hidden border border-border-subtle group shadow-lg">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnRYQGqF8stA78Gja4_wujhRi8aTiOLgUKow2K9cBRfs38H0goQS6JiF2blz32C5gd0S-jbQMdyA8SegtBmqf-2ckU120s3kCZ7Y0LaJKQwdLcIetDRqjiR14nLnWJAKxNWVIxRXqhsZ9jKs3Y8v6-mpuyeIWUsJpGqJg6AoCydwWKOcSGCfY2UnUfXaeIdhORD0esO1lPHoYORrlVAsgrNXKlyYCQxsyBM2Lz46QPRfexKnKp1V3gGYcbepCCMZQEOAAP2BefYRc" 
              alt="Archive Background" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-surface-off-white border-y border-border-subtle">
        <div className="py-16 px-5 md:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 divide-x-0 md:divide-x divide-border-subtle">
            {[
              { stat: '13K+', label: 'Manuscripts' },
              { stat: '5K+', label: 'Books' },
              { stat: '1.2M+', label: 'Pages Archived' },
              { stat: '25+', label: 'Collections' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center justify-center text-center px-4">
                <span className="font-display text-5xl font-bold text-heritage-burgundy mb-2">{item.stat}</span>
                <span className="font-display text-sm font-semibold text-on-surface-variant uppercase tracking-wider">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Box - Red */}
      <section className="relative py-24 bg-heritage-burgundy overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M30 0l30 30-30 30L0 30z' fill='%23ffffff' fill-rule='evenodd'/%3e%3c/svg%3e\")", backgroundSize: '40px 40px' }}></div>
        <div className="relative z-10 px-5 md:px-16 max-w-7xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-institutional-gold uppercase tracking-widest mb-8">About Us</h2>
          <div className="max-w-4xl mx-auto">
            <p className="font-sans text-lg text-white leading-relaxed mb-12">
              Seth Shri Surajmal Taparia E-Granthalay is committed to excellence and seeks to educate its scholars to become responsible, productive and ethical citizens of the world with the ability to think creatively, reason critically and communicate effectively. A team of dedicated faculty members having vast academic, research experience are the backbone of the institution. The primary aim is to create an excellent environment synthesizing cultural values with the highest quality of teaching and training using modern tools.
            </p>
          </div>
          <div className="flex justify-center">
            <Link to="/about" className="px-8 py-3 bg-secondary-container text-on-secondary-container font-display font-bold rounded-full uppercase tracking-wider hover:opacity-90 transition-opacity shadow-lg">
              Read More
            </Link>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-24 px-5 md:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-12 gap-4 max-w-3xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-on-surface">Explore Collections</h2>
          <p className="font-sans text-lg text-on-surface-variant">Browse our meticulously curated digital archives, featuring centuries of preserved human knowledge across philosophy, literature, and science.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <Link to="/manuscripts" className="group relative flex flex-col h-[500px] rounded-xl overflow-hidden border-2 border-heritage-burgundy shadow-lg transition-all duration-300">
            <img 
              src="https://lh3.googleusercontent.com/aida/AP1WRLt3Zxa7iayplSzApTGaY0yDOkdYEkylbQDHlDq2v6KCMvs9UCO8UCP2OYDCUdlmk2Q69h_gvRK09IF59dRk1UJPaDTQhZnpfgV42npD3bsokubuao6nSbPJ2NzkaLzD5gXk8PlGeOF0ccQOyj2jpQstCSpxQ1T2sKo8NKH7GiTpIsUqdKWP22CgXFOaOwmx_t_7JkNFwHZlLDOgbiIPmqXtKahzDitW6HnqZYlr2SEnU5_0JUkuDwj2k1I" 
              alt="Manuscripts" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="relative mt-auto p-8 flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-heritage-burgundy text-on-primary flex items-center justify-center mb-4">
                <Landmark className="w-6 h-6" />
              </div>
              <h3 className="font-display text-3xl font-bold text-on-primary mb-3">Historical Archives & Sanskrit Manuscripts</h3>
              <p className="font-sans text-base text-white/90 mb-auto">Explore thousands of digitized ancient manuscripts and meticulously preserved texts spanning centuries of academic discourse.</p>
              <div className="flex items-center gap-2 text-institutional-gold font-display text-sm font-semibold mt-6 group-hover:translate-x-2 transition-transform">
                Explore Archive
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

          <Link to="/books" className="group relative flex flex-col h-[500px] rounded-xl overflow-hidden border-2 border-heritage-burgundy shadow-lg transition-all duration-300">
            <img 
              src="https://lh3.googleusercontent.com/aida/AP1WRLv2oQrE4MxqWR93ZbzsOn4E068RVVmLf5UWkQd_xpymDDvCAqhfNQkZbTEn_IWDG3chGfp89qJtEoE_885N83VQkYpu0bePBSESqnBdeXG8aOoyVIksyyyATgBtDz7kQIuLv-LNNvoxQri3__hRpzI_w7x-wyGd5VnfqT0NZCpK4vJisoGQ-Q2XBN31f3Z8gzUDeoXPOWGRRL53731VP35m6NCpVeODKW8f2FusHyfAJtp61UevDDiqHnE" 
              alt="Rare Books" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="relative mt-auto p-8 flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-heritage-burgundy text-on-primary flex items-center justify-center mb-4">
                <Library className="w-6 h-6" />
              </div>
              <h3 className="font-display text-3xl font-bold text-on-primary mb-3">Rare Books Collection</h3>
              <p className="font-sans text-base text-white/90 mb-auto">Browse ancient books, complex philosophy texts, and carefully preserved literary archives from esteemed global collections.</p>
              <div className="flex items-center gap-2 text-institutional-gold font-display text-sm font-semibold mt-6 group-hover:translate-x-2 transition-transform">
                Browse Collection
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

        </div>
      </section>

      {/* Footer About Simple Banner */}
      <section className="py-24 bg-heritage-burgundy text-center overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
        <div className="px-5 md:px-16 max-w-3xl mx-auto flex flex-col items-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-lg w-fit mb-6">
            <BookOpen className="w-4 h-4 text-institutional-gold" />
            <span className="font-display text-xs font-semibold text-white uppercase tracking-wider">About Seth Shri Surajmal Taparia E-Granthalay</span>
          </div>
          <h2 className="font-display text-4xl font-bold text-white mb-6">Our Mission</h2>
          <p className="font-display text-2xl font-semibold text-institutional-gold mb-6 leading-snug">Preserving Knowledge For Future Generations. Access historical archives, rare manuscripts, and digital collections from anywhere in the world.</p>
          <p className="font-sans text-lg text-white/90 mb-8">Seth Shri Surajmal Taparia E-Granthalay is dedicated to the meticulous preservation of our shared cultural and academic heritage. By digitizing fragile texts and making them globally accessible, we bridge the gap between ancient wisdom and modern scholarship.</p>
          <Link to="/about" className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-institutional-gold text-heritage-burgundy rounded-lg font-display text-sm font-bold hover:opacity-90 transition-opacity">
            Read More
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
