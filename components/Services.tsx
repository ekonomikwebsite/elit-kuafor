
import React from 'react';
import { SERVICES, CONTACT } from '../constants';

export const Services: React.FC = () => {
  const whatsappUrl = `https://wa.me/${CONTACT.WHATSAPP.replace('+', '')}`;

  return (
    <section id="hizmetler" className="py-24 bg-[#1a1a1a] text-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h3 className="text-[#bf953f] text-sm font-semibold tracking-widest uppercase">Deneyim ve Uzmanlık</h3>
          <h2 className="text-4xl md:text-5xl font-serif">Hizmet Alanlarımız</h2>
          <div className="w-24 h-1 bg-[#bf953f] mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {SERVICES.map((category, idx) => (
            <div key={idx} className="space-y-8">
              <h4 className="text-2xl font-serif text-[#bf953f] border-b border-gray-800 pb-4">
                {category.category}
              </h4>
              <ul className="space-y-8">
                {category.items.map((item, i) => (
                  <li key={i} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-2">
                      <h5 className="text-lg font-bold group-hover:text-[#bf953f] transition-colors">{item.title}</h5>
                    </div>
                    <p className="text-sm text-gray-400 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <p className="text-gray-500 text-xs tracking-widest uppercase mb-6">Özel hizmetlerimiz ve fiyat bilgisi için</p>
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border-2 border-[#bf953f] text-[#bf953f] hover:bg-[#bf953f] hover:text-white transition-all font-bold tracking-widest text-sm"
          >
            BİLGİ ALIN
          </a>
        </div>
      </div>
    </section>
  );
};
