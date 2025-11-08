import { Facebook, Instagram, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0b0b0b] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          <div>
            <img
              src="/images/logoraz.png"
              alt="Răzvan Detailing Brașov"
              className="h-6 w-auto mb-5"
            />
            <p className="text-[#d1d1d1]/70 leading-relaxed text-sm mb-5">
              Servicii premium de detailing auto în Brașov.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-black/40 border border-[#C9A961]/20 rounded-lg flex items-center justify-center text-[#C9A961] hover:bg-[#C9A961] hover:text-black transition-all duration-300 hover:border-[#C9A961]"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-black/40 border border-[#C9A961]/20 rounded-lg flex items-center justify-center text-[#C9A961] hover:bg-[#C9A961] hover:text-black transition-all duration-300 hover:border-[#C9A961]"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-5">Link-uri Rapide</h3>
            <ul className="space-y-2.5">
              {['Home', 'Services', 'Pricing', 'FAQ'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="text-[#d1d1d1]/60 hover:text-[#C9A961] transition-colors duration-200 text-sm"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-5">Contact & Program</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <Phone className="w-4 h-4 text-[#C9A961] mr-2.5 flex-shrink-0" />
                <a href="https://wa.me/40784511361" target="_blank" rel="noopener noreferrer" className="text-[#d1d1d1]/60 hover:text-[#C9A961] transition-colors duration-200 text-sm">
                  0784 511 361
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="w-4 h-4 text-[#C9A961] mr-2.5 flex-shrink-0 mt-0.5" />
                <div className="text-[#d1d1d1]/60 text-sm">
                  <div className="mb-3">Brașov, Avram Iancu 48A</div>
                  <div className="space-y-1">
                    <div>Luni-Vineri: 09:00 - 18:00</div>
                    <div>Sâmbătă-Duminică: închis</div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#C9A961]/10 pt-8">
          <p className="text-[#d1d1d1]/50 text-xs text-center">
            © {currentYear} Răzvan Detailing Brașov. Toate drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
}
