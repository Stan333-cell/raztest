import { Check } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

export default function Pricing() {

  const packages = [
    {
      name: 'Pachet Basic',
      price: '0',
      popular: false,
      features: [
        'Spălare exterioară completă',
        'Spumare activă profesională',
        'Uscare și protecție caroserie',
        'Degresare jante',
        'Luciu anvelope',
        'Aspirare interioară rapidă'
      ]
    },
    {
      name: 'Pachet Premium',
      price: '0',
      popular: true,
      features: [
        'Tot din pachetul Basic',
        'Curățare interioară completă',
        'Hidratare bord și plastice',
        'Dressing chedere și presuri',
        'Curățare geamuri interior/exterior',
        'Tratament piele premium',
        'Curățare praguri'
      ]
    },
    {
      name: 'Pachet Ultimate',
      price: '0',
      popular: false,
      features: [
        'Tot din pachetul Premium',
        'Injecție-extracție scaune',
        'Curățare profundă mochete',
        'Curățare compartiment motor',
        'Polish ușor caroserie',
        'Alimentare lichid parbriz',
        'Îndepărtare pete profesională',
        'Dezinfectare interior cu ozon'
      ]
    }
  ];

  const { ref: packagesRef, visibleItems: packageVisibleItems } = useStaggeredScrollAnimation(packages.length, { threshold: 0.2 });

  return (
    <section id="pricing" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <AnimatedSection animation="fade-up" delay={0}>
            <p className="text-xs sm:text-sm uppercase tracking-widest text-[#C9A961] mb-6 font-semibold">PACHETE & PREȚURI</p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight">
              Soluții Personalizate Pentru <span className="text-[#C9A961]">Fiecare Mașină</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={400}>
            <p className="text-[#d1d1d1] text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed px-2">
              Alege pachetul perfect pentru nevoile mașinii tale. Toate prețurile includ servicii mobile.
            </p>
          </AnimatedSection>
        </div>

        <div ref={packagesRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-6 sm:p-8 lg:p-10 transition-all duration-700 cursor-pointer shimmer ${
                packageVisibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${
                pkg.popular
                  ? 'bg-gradient-to-b from-[#C9A961]/20 via-[#C9A961]/10 to-black/50 border-2 border-[#C9A961] transform md:scale-105 glow-gold-strong hover:scale-110 hover:-translate-y-3 hover:glow-gold-strong'
                  : 'bg-black/50 glass-card border border-[#C9A961]/30 hover:border-[#C9A961]/70 hover:transform hover:scale-105 hover:-translate-y-3 card-shadow hover:card-shadow-hover'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {pkg.popular && (
                <>
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 bg-[#C9A961] text-black px-4 sm:px-6 py-1.5 sm:py-2 rounded-lg font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg glow-gold z-30">
                    Popular
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#C9A961]/10 via-transparent to-transparent rounded-2xl pointer-events-none" />
                </>
              )}

              <div className="text-center mb-6 sm:mb-8">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">{pkg.name}</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-4xl sm:text-5xl font-bold text-[#C9A961]">{pkg.price}</span>
                  <span className="text-gray-400 ml-2 text-sm sm:text-base">Lei</span>
                </div>
                <p className="text-gray-500 text-xs sm:text-sm">începând de la</p>
              </div>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-gray-300 text-sm sm:text-base">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A961] mr-2 sm:mr-3 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="tel:0770434921"
                className={`block w-full text-center py-4 sm:py-5 rounded-lg font-bold text-sm sm:text-base transition-all duration-300 relative overflow-hidden group shimmer ${
                  pkg.popular
                    ? 'bg-[#C9A961] text-black hover:bg-[#B89951] transform hover:scale-105 hover:-translate-y-1 glow-gold hover:glow-gold-strong'
                    : 'bg-zinc-900/50 text-[#C9A961] border border-[#C9A961]/40 hover:bg-[#C9A961] hover:text-black hover:glow-gold'
                }`}
              >
                <span className="relative z-10">Rezervă Acum</span>
              </a>
            </div>
          ))}
        </div>

        <AnimatedSection animation="fade-up" delay={0}>
          <div className="mt-16 sm:mt-24 lg:mt-32 text-center max-w-3xl mx-auto px-4">
            <p className="text-[#d1d1d1] text-base sm:text-lg lg:text-xl mb-8 sm:mb-10 leading-relaxed">
              Fiecare mașină este unică. Îți oferim un plan de îngrijire complet personalizat, adaptat nevoilor tale.
            </p>
            <a
              href="tel:0770434921"
              className="inline-block bg-[#C9A961] text-black px-8 sm:px-12 py-4 sm:py-6 rounded-lg font-bold text-base sm:text-lg hover:bg-[#B89951] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 glow-gold hover:glow-gold-strong relative overflow-hidden group shimmer"
            >
              <span className="relative z-10">Contactează-ne</span>
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
