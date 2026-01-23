
import React from 'react';
import { CONTACT } from '../constants';

const BranchCard: React.FC<{ branch: typeof CONTACT.BOSTANCI }> = ({ branch }) => (
  <div className="bg-white p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
    <div className="mb-6 flex items-center justify-between">
      <h4 className="text-2xl font-serif text-gray-900">{branch.NAME}</h4>
      <div className="w-10 h-10 flex items-center justify-center bg-gray-50 group-hover:bg-[#bf953f] transition-colors">
        <svg className="w-5 h-5 text-gray-400 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
      </div>
    </div>
    <div className="space-y-4">
      <div className="flex gap-4">
        <span className="text-[10px] uppercase font-bold text-gray-400 w-16">Adres</span>
        <p className="text-sm text-gray-600 flex-1">{branch.ADDRESS}</p>
      </div>
      <div className="flex gap-4">
        <span className="text-[10px] uppercase font-bold text-gray-400 w-16">Telefon</span>
        <a href={`tel:${branch.PHONE.replace(/\s/g, '')}`} className="text-sm font-bold text-gray-900 hover:text-[#bf953f] transition-colors">{branch.PHONE}</a>
      </div>
      <div className="pt-6">
        <a 
          href={branch.MAP} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs font-bold tracking-[0.2em] text-[#bf953f] hover:underline"
        >
          HARİTADA GÖRÜNTÜLE &rarr;
        </a>
      </div>
    </div>
  </div>
);

export const Branches: React.FC = () => {
  return (
    <section id="şubeler" className="py-24 bg-gray-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h3 className="text-[#bf953f] text-sm font-semibold tracking-widest uppercase">Lokasyonlarımız</h3>
          <h2 className="text-4xl md:text-5xl font-serif">Size En Yakın Elit Kuaför</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <BranchCard branch={CONTACT.BOSTANCI} />
          <BranchCard branch={CONTACT.BAYRAMOGLU} />
        </div>

        <div className="mt-16 bg-[#1a1a1a] p-8 text-center text-white">
          <h5 className="text-xs tracking-[0.3em] font-medium uppercase text-gray-400 mb-4">Çalışma Saatlerimiz</h5>
          <p className="text-lg md:text-xl font-serif italic text-[#bf953f]">{CONTACT.HOURS}</p>
        </div>
      </div>
    </section>
  );
};
