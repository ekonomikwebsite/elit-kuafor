
import React, { useState } from 'react';
import { CONTACT } from '../constants';

interface NavbarProps {
  scrolled: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappUrl = `https://wa.me/${CONTACT.WHATSAPP.replace('+', '')}`;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#giriş" className="flex-shrink-0 flex flex-col items-center group cursor-pointer">
            <span className={`text-xl font-bold tracking-widest transition-colors ${scrolled ? 'text-gray-900 group-hover:text-[#bf953f]' : 'text-white group-hover:text-[#fcf6ba]'}`}>
              ELİT KUAFÖR
            </span>
            <span className={`text-[10px] tracking-[0.2em] font-medium transition-colors ${scrolled ? 'text-gray-600 group-hover:text-[#bf953f]' : 'text-gray-300 group-hover:text-[#fcf6ba]'}`}>
              İDRİS & ERKAN
            </span>
          </a>
          
          <div className="hidden md:flex space-x-8 uppercase text-xs font-semibold tracking-widest">
            {['Giriş', 'Hakkımızda', 'Hizmetler', 'Şubeler'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`${scrolled ? 'text-gray-800 hover:text-[#bf953f]' : 'text-white hover:text-gray-300'} transition-colors`}
              >
                {item}
              </a>
            ))}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={`px-4 py-2 border ${scrolled ? 'border-gray-800 text-gray-800' : 'border-white text-white'} hover:bg-[#bf953f] hover:border-transparent hover:text-white transition-all`}>
              RANDEVU AL
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? 'text-gray-900' : 'text-white'} focus:outline-none`}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-white shadow-xl`}>
        <div className="px-4 pt-4 pb-6 space-y-4 text-center">
          {['Giriş', 'Hakkımızda', 'Hizmetler', 'Şubeler'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="block text-sm font-semibold text-gray-800 tracking-widest py-2"
            >
              {item}
            </a>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-3 bg-[#bf953f] text-white font-bold tracking-widest"
          >
            RANDEVU AL
          </a>
        </div>
      </div>
    </nav>
  );
};
