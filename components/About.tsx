
import React, { useState, useEffect } from 'react';

export const About: React.FC = () => {
  const [imgLoaded, setImgLoaded] = useState(false);
  
  // Local image shipped from public/img.
  const aboutImage = "img/about.png";

  useEffect(() => {
    const img = new Image();
    img.src = aboutImage;
    img.onload = () => setImgLoaded(true);
  }, [aboutImage]);

  return (
    <section id="hakkımızda" className="relative py-32 bg-white overflow-hidden scroll-mt-24">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-gray-50 rounded-full blur-[120px] opacity-40"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            {/* Elegant Image Frame */}
            <div className="relative aspect-[4/5] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.2)] bg-gray-50">
              <div className="absolute inset-0 border-[15px] border-white z-20 pointer-events-none"></div>
              
              <img 
                src={aboutImage}
                alt="Elit Kuaför Ustalık"
                className={`w-full h-full object-cover transition-all duration-[2000ms] ${imgLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
              />

              {/* Shimmer loading if not loaded */}
              {!imgLoaded && (
                <div className="absolute inset-0 bg-gray-100 animate-pulse"></div>
              )}
            </div>
            
            {/* Achievement Badge */}
            <div className="absolute -bottom-10 -right-6 md:-right-12 bg-[#1a1a1a] text-white p-12 shadow-2xl z-30 transform hover:-translate-y-2 transition-transform duration-700">
              <div className="flex flex-col">
                <span className="text-6xl font-serif text-[#bf953f] mb-2 tracking-tighter">20+</span>
                <span className="text-[10px] tracking-[0.5em] uppercase font-bold text-gray-400 leading-relaxed">Yıllık Köklü <br />Tecrübe</span>
              </div>
              <div className="absolute top-0 right-0 w-20 h-[2px] bg-[#bf953f]"></div>
            </div>
          </div>

          <div className="space-y-14">
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-12 h-[1px] bg-[#bf953f]"></div>
                <h3 className="text-[#bf953f] text-[10px] font-bold tracking-[0.6em] uppercase">Mirasımız</h3>
              </div>
              <h2 className="text-5xl md:text-7xl font-serif text-gray-900 leading-[1.1] tracking-tight">
                Sanatın ve <br />
                <span className="text-gray-400 italic font-normal">Ustalığın Adresi</span>
              </h2>
            </div>
            
            <div className="space-y-8">
              <p className="text-gray-600 text-xl leading-relaxed font-light">
                İdris ve Erkan'ın ortak vizyonuyla 2003 yılında kurulan <span className="text-gray-900 font-medium italic underline decoration-[#bf953f]/30 underline-offset-8">Elit Kuaför</span>, her saç telini bir tuval gibi işler.
              </p>
              <div className="border-l-[1px] border-[#bf953f] pl-10 py-6">
                <p className="text-gray-800 italic text-xl leading-relaxed font-medium">
                  "Biz her zaman en iyisini değil, size en çok yakışanı hedefliyoruz. Güzelliğiniz bizim imzamızdır."
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-16 pt-6">
              <div className="space-y-4">
                <h4 className="font-bold text-[11px] uppercase tracking-[0.3em] text-gray-900 border-b border-gray-100 pb-2">Kişisel Analiz</h4>
                <p className="text-sm text-gray-500 leading-relaxed font-light">Yüz hatlarınız ve saç yapınız uzmanlarımız tarafından analiz edilerek size en uygun tasarım belirlenir.</p>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-[11px] uppercase tracking-[0.3em] text-gray-900 border-b border-gray-100 pb-2">Global Teknik</h4>
                <p className="text-sm text-gray-500 leading-relaxed font-light">Dünya çapında kabul görmüş teknikler ve en kaliteli ürünlerle saç sağlığınızı koruyoruz.</p>
              </div>
            </div>

            <div className="pt-10">
              <a 
                href="#şubeler"
                className="group inline-flex items-center gap-6 py-2"
              >
                <span className="text-[10px] font-bold tracking-[0.5em] text-gray-900 uppercase">Şubelerimizi Keşfedin</span>
                <div className="w-20 h-[1px] bg-gray-200 group-hover:w-32 group-hover:bg-[#bf953f] transition-all duration-700"></div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
