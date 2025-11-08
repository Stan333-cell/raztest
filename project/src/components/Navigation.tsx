import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Despre Noi', id: 'about' },
    { name: 'Prețuri', id: 'services' },
    { name: 'Galerie', id: 'gallery' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'pt-4' : 'pt-6'}`}>
      <div className="max-w-5xl mx-auto px-4">
        <div className={`flex items-center justify-center transition-all duration-500 ${
          isScrolled
            ? 'bg-black/90 backdrop-blur-md rounded-full px-8 py-3.5 shadow-2xl border border-white/10'
            : 'bg-transparent'
        }`}>
          <div className="hidden lg:flex items-center justify-between w-full">
            <img
              src="/images/logoraz.png"
              alt="Răzvan Detailing Brașov"
              className="h-8 w-auto cursor-pointer -my-8"
              onClick={() => scrollToSection('hero')}
            />

            <div className="flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-white/90 hover:text-[#C9A961] transition-colors duration-200 font-medium text-base whitespace-nowrap relative group"
                >
                  {link.name}
                  <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#C9A961] group-hover:w-full transition-all duration-300 ease-out"></span>
                </button>
              ))}
            </div>

            <a
              href="https://wa.me/40784511361"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C9A961] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#B89951] transition-all duration-200 flex items-center gap-2 text-base whitespace-nowrap group hover:shadow-lg hover:shadow-[#C9A961]/50"
            >
              Programează-te
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          <div className="lg:hidden flex items-center justify-between w-full">
            <img
              src="/images/logoraz.png"
              alt="Răzvan Detailing Brașov"
              className="h-10 w-auto cursor-pointer"
              onClick={() => scrollToSection('hero')}
            />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#C9A961] p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-black/98 backdrop-blur-md border-t border-[#C9A961]/20 mt-2">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="block w-full text-left text-gray-300 hover:text-[#C9A961] py-3 px-4 rounded transition-colors duration-200"
              >
                {link.name}
              </button>
            ))}
            <a
              href="https://wa.me/40784511361"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-[#C9A961] text-black px-4 py-3 rounded-lg font-semibold hover:bg-[#B89951] transition-colors duration-200 mt-2"
            >
              Programează-te
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
