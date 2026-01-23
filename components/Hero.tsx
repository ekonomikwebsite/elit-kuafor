
import React, { useState, useEffect } from 'react';
import { CONTACT } from '../constants';

export const Hero: React.FC = () => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const whatsappUrl = `https://wa.me/${CONTACT.WHATSAPP.replace('+', '')}`;

  // Pointing to the image provided by the user.
  // Ensure the image is saved as 'public/img/hero.jpg'.
  const heroImagePath = "img/hero.jpg";

  useEffect(() => {
    const img = new Image();
    img.src = heroImagePath;
    img.onload = () => setImgLoaded(true);
    img.onerror = () => {
      console.warn("[Elit Kuaför] 'img/hero.jpg' not found. Please ensure the file exists in 'public/img'.");
      setImgError(true);
    };
  }, [heroImagePath]);

  return (
    <section id="giriş" className="relative h-screen flex items-center justify-center overflow-hidden scroll-mt-24 bg-[#0a0a0a]">
      {/* Dynamic Background Image Layer */}
      {!imgError ? (
        <img 
          src={heroImagePath}
          alt="Elit Kuaför Sanatsal Dokunuş"
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-[2500ms] z-0 ${imgLoaded ? 'scale-100 opacity-60' : 'scale-110 opacity-0'}`}
        />
      ) : (
        /* Sophisticated Text Fallback if image path is incorrect */
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <span className="text-[20vw] font-serif font-bold text-white whitespace-nowrap">ELİT KUAFÖR</span>
        </div>
      )}
      
      {/* High-End Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-transparent to-black/95 z-[1]"></div>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] z-[1]"></div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl">
        <div className={`transition-all duration-1000 transform ${imgLoaded || imgError ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-block mb-6">
             <h2 className="text-white text-[10px] md:text-xs font-bold tracking-[0.8em] uppercase opacity-80 mb-2">
               Lüksün ve Estetiğin Buluşma Noktası
             </h2>
             <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#bf953f] to-transparent"></div>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl text-white font-serif mb-8 leading-tight tracking-tight">
            Elit <br />
            <span className="italic font-normal gold-text">Dokunuş</span>
          </h1>
          
          <p className="text-gray-300 text-sm md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed tracking-widest uppercase opacity-90">
            "Saç tasarımında 20 yıllık tecrübe, modern vizyon ve kişiye özel elit hizmet."
            <br />
            <span className="text-[11px] mt-6 block font-bold text-[#bf953f] tracking-[0.5em]">İDRİS & ERKAN</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-14 py-5 overflow-hidden border border-[#bf953f]"
            >
              <div className="absolute inset-0 bg-[#bf953f] transition-transform duration-500 transform translate-y-full group-hover:translate-y-0"></div>
              <span className="relative text-white group-hover:text-black font-bold tracking-[0.3em] text-[10px] uppercase transition-colors duration-500">RANDEVU AL</span>
            </a>
            <a 
              href="#hizmetler"
              className="px-14 py-5 bg-transparent border border-white/20 text-white hover:border-white transition-all font-bold tracking-[0.3em] text-[10px] uppercase backdrop-blur-sm"
            >
              KEŞFEDİN
            </a>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30 z-10">
        <div className="w-[1px] h-20 bg-gradient-to-b from-[#bf953f] to-transparent animate-pulse"></div>
      </div>
    </section>
  );
};
