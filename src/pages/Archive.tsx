import React, { useState, useMemo } from 'react';
import { ArrowRight, ShieldCheck, Microscope, Globe, ArrowDownAZ, ArrowUpZA } from 'lucide-react';
import { archiveItems } from '../data';
import { useLocation } from 'react-router-dom';

interface ArchiveProps {
  filterType?: 'book' | 'manuscript';
}

export default function Archive({ filterType }: ArchiveProps) {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const location = useLocation();
  
  const isBooks = filterType === 'book' || location.pathname.includes('books');
  
  const title = isBooks ? 'Historical Books & Rare Volumes' : 'Historical Manuscripts';
  const description = isBooks 
    ? 'Explore our meticulously curated digital archive of rare books, ranging from ancient philosophical treatises to centuries-old scientific manuscripts.'
    : 'Explore our curated selection of rare primary sources, ranging from ancient palm leaf scrolls to medieval vellum codices, preserving the intellectual heritage of centuries past.';
    
  let displayItems = archiveItems;
  if (filterType) {
    displayItems = displayItems.filter(item => item.type === filterType);
  } else if (isBooks) {
    displayItems = displayItems.filter(item => item.type === 'book');
  } else if (location.pathname.includes('manuscripts')) {
    displayItems = displayItems.filter(item => item.type === 'manuscript');
  }

  const sortedItems = useMemo(() => {
    return [...displayItems].sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.title.localeCompare(b.title);
      } else {
        return b.title.localeCompare(a.title);
      }
    });
  }, [displayItems, sortOrder]);

  const toggleSort = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  return (
    <main className="flex-grow bg-surface pb-24">
      {/* Header */}
      <section className="px-5 md:px-16 max-w-7xl mx-auto py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-heritage-burgundy mb-6">{title}</h1>
            <p className="font-sans text-lg text-on-surface-variant leading-relaxed">
              {description}
            </p>
          </div>
          <div className="flex items-center gap-4 flex-shrink-0">
            <button 
              onClick={toggleSort}
              className="flex items-center gap-2 px-5 py-2 border border-border-subtle rounded-lg font-display text-sm font-semibold text-on-surface hover:bg-surface-container transition-colors"
            >
              {sortOrder === 'asc' ? <ArrowDownAZ className="w-4 h-4" /> : <ArrowUpZA className="w-4 h-4" />}
              Sort {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {sortedItems.map((item) => (
            <div key={item.id} className="group flex flex-col bg-surface-container-lowest border border-border-subtle rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300">
              <div className="h-64 relative overflow-hidden bg-surface-container">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 px-3 py-1 bg-surface-container-lowest/90 backdrop-blur border border-border-subtle rounded font-display text-xs font-bold text-on-surface">
                  {item.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="font-display text-xs font-bold text-heritage-burgundy uppercase tracking-wider mb-2">
                  {item.period}
                </div>
                <h3 className="font-display text-xl font-bold text-on-surface mb-2 leading-snug">{item.title} - {item.author}</h3>
                <p className="font-sans text-sm text-on-surface-variant mt-2 mb-6 line-clamp-3 leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-border-subtle pt-4">
                  <span className="font-sans text-sm italic text-on-surface-variant">{item.year}</span>
                  <button className="flex items-center gap-1 font-display text-sm font-bold text-heritage-burgundy group-hover:text-primary transition-colors">
                    View Archive
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dummy */}
        <div className="flex justify-center items-center gap-2 mb-24">
          <button className="w-10 h-10 flex items-center justify-center border border-border-subtle rounded text-on-surface-variant hover:bg-surface-container">&lt;</button>
          <button className="w-10 h-10 flex items-center justify-center bg-heritage-burgundy text-on-primary rounded font-display font-bold">1</button>
          <button className="w-10 h-10 flex items-center justify-center border border-border-subtle rounded text-on-surface-variant hover:bg-surface-container font-display font-medium">2</button>
          <button className="w-10 h-10 flex items-center justify-center border border-border-subtle rounded text-on-surface-variant hover:bg-surface-container font-display font-medium">3</button>
          <span className="px-2 text-on-surface-variant">...</span>
          <button className="w-10 h-10 flex items-center justify-center border border-border-subtle rounded text-on-surface-variant hover:bg-surface-container font-display font-medium">12</button>
          <button className="w-10 h-10 flex items-center justify-center border border-border-subtle rounded text-on-surface-variant hover:bg-surface-container">&gt;</button>
        </div>

        {/* Info Blocks Bottom */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-container-lowest border border-border-subtle p-8 rounded-xl shadow-sm">
            <ShieldCheck className="w-8 h-8 text-heritage-burgundy mb-4" strokeWidth={1.5} />
            <h4 className="font-display text-xl font-bold text-on-surface mb-3">Provenance Research</h4>
            <p className="font-sans text-base text-on-surface-variant leading-relaxed">
              Every book in our digital collection undergoes rigorous scholarly verification of its physical origin and chain of custody over the centuries.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-border-subtle p-8 rounded-xl shadow-sm">
            <Microscope className="w-8 h-8 text-heritage-burgundy mb-4" strokeWidth={1.5} />
            <h4 className="font-display text-xl font-bold text-on-surface mb-3">Preservation Tech</h4>
            <p className="font-sans text-base text-on-surface-variant leading-relaxed">
              We utilize multi-spectral imaging and non-invasive digital scanning to preserve the finest details of every volume without damaging the physical artifacts.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-border-subtle p-8 rounded-xl shadow-sm">
            <Globe className="w-8 h-8 text-heritage-burgundy mb-4" strokeWidth={1.5} />
            <h4 className="font-display text-xl font-bold text-on-surface mb-3">Open Access</h4>
            <p className="font-sans text-base text-on-surface-variant leading-relaxed">
              Guided by our mission to democratize heritage, our digital library remains freely accessible to researchers, students, and bibliophiles worldwide.
            </p>
          </div>
        </div>

      </section>
    </main>
  );
}
