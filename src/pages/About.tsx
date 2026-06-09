import React from 'react';
import { BookOpen, CheckCircle, Globe } from 'lucide-react';
import { teamMembers } from '../data';

export default function About() {
  return (
    <main className="flex-grow flex flex-col items-center">
      
      {/* Our Story / Team Section */}
      <section className="w-full py-16 md:py-24 border-b border-border-subtle mb-16">
        <div className="max-w-7xl px-5 md:px-16 mx-auto">
          <div className="max-w-3xl mb-16 mx-auto text-center">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-heritage-burgundy mb-6">Our Story</h1>
            <p className="font-sans text-lg text-on-surface-variant leading-relaxed">
              Founded on principles of rigorous academic preservation, the Seth Shri Surajmal Taparia E-Granthalay Digital Archive stands as a testament to institutional longevity. We curate and digitize profound collections, ensuring access to essential historical texts for scholars worldwide. Our commitment marries traditional archival reverence with modern accessibility.
            </p>
          </div>

          {/* Top Row: 3 Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {teamMembers.slice(0, 3).map((member) => (
              <div key={member.id} className="flex flex-col gap-4">
                <div className="aspect-square rounded-xl overflow-hidden border border-border-subtle bg-surface-container-high group">
                  <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="px-2">
                  <h3 className="font-display text-2xl font-bold text-heritage-burgundy mb-1">{member.name}</h3>
                  <p className="font-display text-xs font-extrabold text-institutional-gold uppercase tracking-wider">{member.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Remaining Members */}
          <div className="flex flex-col gap-6">
            {teamMembers.slice(3).map((member) => (
              <div key={member.id} className="bg-surface-off-white border border-border-subtle rounded-xl overflow-hidden flex flex-col md:flex-row group hover:shadow-md transition-shadow duration-300">
                <div className="w-full md:w-1/3 aspect-video md:aspect-auto relative bg-surface-container-high border-r border-border-subtle">
                  <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center w-full md:w-2/3">
                  <h3 className="font-display text-2xl font-bold text-heritage-burgundy mb-1">{member.name}</h3>
                  <p className="font-display text-xs font-extrabold text-institutional-gold uppercase tracking-wider mb-4">{member.role}</p>
                  <p className="font-sans text-base text-on-surface-variant max-w-3xl leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="w-full max-w-7xl px-5 md:px-16 pb-12 text-center">
        <h1 className="font-display text-5xl font-bold text-heritage-burgundy mb-6">Mission & Vision</h1>
        <p className="font-sans text-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
          Seth Shri Surajmal Taparia E-Granthalay is dedicated to the meticulous preservation of humanity's intellectual heritage, serving as a steadfast guardian of ancient wisdom and a beacon for future scholarship.
        </p>
      </section>

      {/* Bento Grid */}
      <section className="w-full max-w-7xl px-5 md:px-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Mission Card */}
          <div className="md:col-span-8 bg-surface-off-white border border-border-subtle rounded-xl p-8 md:p-12 relative overflow-hidden group transition-colors duration-300">
            <div className="absolute top-0 left-0 w-2 h-full bg-heritage-burgundy"></div>
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="p-4 bg-surface-container-high rounded-full text-heritage-burgundy flex-shrink-0">
                <BookOpen className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="font-display text-3xl font-bold text-on-background mb-4">Our Mission</h2>
                <p className="font-sans text-base text-on-surface-variant mb-6 leading-relaxed">
                  Our mission is to safeguard the fragility of historical records through advanced archival methodologies. We strive to systematically collect, meticulously restore, and eternally preserve ancient manuscripts, seminal texts, and unique artifacts. By transforming decaying physical formats into robust digital assets, we ensure that the foundational wisdom of our ancestors remains accessible, uncorrupted, and intellectually potent for generations yet unborn.
                </p>
                <ul className="space-y-3 font-display text-sm font-medium text-on-surface-variant">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-heritage-burgundy flex-shrink-0" />
                    Rigorous preservation protocols for delicate materials.
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-heritage-burgundy flex-shrink-0" />
                    High-fidelity digitization of rare manuscripts.
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-heritage-burgundy flex-shrink-0" />
                    Unwavering commitment to historical accuracy and provenance.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Decorative Image */}
          <div className="md:col-span-4 rounded-xl overflow-hidden min-h-[300px] md:min-h-full relative border border-border-subtle">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOrzOMrI-zmD7WjzGZ_c6Kp_vDhct6wg2PIFVEwXR5DkmEdNCLrmNKUOncz9NyMRnfDLRerec4iaFyzmdorsXeCGNDJsaXqcTes-j2ZFTeyzapTHpRzoGPvdQEDG2rYvFDpW8Z_A1WV10mc2iNGHbYUqHyc0RbyFOlT3ttJvnguzA5Q7wYSj9e7uhHywIszqVJYKK9AWMW1a4MP6jcE9KKGoXBVcghjtt4DaafnoCUk32-jzAORF4MHnEodEEO1-fEdEi9j8Mow8E" 
              alt="Preservation" 
              className="absolute inset-0 w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-6">
              <span className="font-display text-sm text-heritage-burgundy font-bold uppercase tracking-wider">Preservation</span>
            </div>
          </div>

          {/* Vision Card */}
          <div className="md:col-span-12 bg-heritage-burgundy rounded-xl p-8 md:p-12 mt-2 relative overflow-hidden shadow-lg">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <Globe className="w-10 h-10 text-institutional-gold" strokeWidth={1.5} />
                  <h2 className="font-display text-4xl font-bold text-on-primary">Our Vision</h2>
                </div>
                <p className="font-sans text-lg text-white/90 leading-relaxed">
                  We envision a globally interconnected intellectual landscape where geography and time are no longer barriers to knowledge. Seth Shri Surajmal Taparia E-Granthalay aims to become the premier digital bridge connecting silent, historical archives with dynamic, modern scholarship. By democratizing access to humanity's collective heritage, we aspire to fuel new discoveries, foster deep cultural understanding, and inspire a renaissance of cross-disciplinary academic excellence worldwide.
                </p>
              </div>
              <div className="flex-shrink-0 w-full md:w-1/3">
                <div className="bg-primary p-8 rounded-xl border border-white/10 shadow-inner">
                  <h3 className="font-display text-xs font-bold uppercase tracking-wider text-institutional-gold mb-2">Core Pillar</h3>
                  <p className="font-display text-2xl font-bold text-on-primary mb-2">Universal Access</p>
                  <p className="font-sans text-base text-white/90">Building the definitive open-access infrastructure for scholarly research.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
