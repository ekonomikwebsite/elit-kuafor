
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <div className="text-center md:text-left">
            <h4 className="text-2xl font-bold tracking-widest text-gray-900">ELİT KUAFÖR</h4>
            <span className="text-xs tracking-[0.2em] font-medium text-gray-500 uppercase">İdrıs & Erkan</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-[10px] uppercase font-bold tracking-widest text-gray-600">
            <a href="#giriş" className="hover:text-[#bf953f]">Giriş</a>
            <a href="#hakkımızda" className="hover:text-[#bf953f]">Hakkımızda</a>
            <a href="#hizmetler" className="hover:text-[#bf953f]">Hizmetler</a>
            <a href="#şubeler" className="hover:text-[#bf953f]">Şubeler</a>
          </div>

          <div className="hidden md:block">
            {/* Social links placeholder or empty to maintain layout balance */}
          </div>
        </div>

        <div className="border-t border-gray-100 pt-10 text-center">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">
            © {new Date().getFullYear()} Elit Kuaför | Tüm Hakları Saklıdır. "Elit Bir Dokunuş"
          </p>
        </div>
      </div>
    </footer>
  );
};
