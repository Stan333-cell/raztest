import { Car, Sparkles, Droplets, Armchair, Wrench, Gauge, Shield } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

export default function Services() {
  const services = [
    {
      icon: Sparkles,
      title: 'DEGRESARE JANTE',
      subtitle: 'Jante Curate & Strălucitoare',
      description: 'Degresare profesională, luciu cauciucuri și aplicare dressing pentru un aspect impecabil',
      image: 'images/rim.jpg',
    },
    {
      icon: Droplets,
      title: 'SPĂLARE EXTERIOARĂ COMPLETĂ',
      subtitle: 'Exterior Curat & Protejat',
      description: 'Spumare activă, curățare delicată, uscare rapidă și aplicare soluții de protecție caroserie',
      image: 'images/exterior.jpg',
    },
    {
      icon: Car,
      title: 'CURĂȚARE INTERIOR COMPLETĂ',
      subtitle: 'Interior Îngrijit Complet',
      description: 'Aspirare completă, curățare bord, plastice, chedere, presuri și geamuri pentru un mediu fresh',
      image: 'images/interior.jpg',
    },
    {
      icon: Armchair,
      title: 'TRATAMENT PIELE PREMIUM',
      subtitle: 'Piele Ca Nouă',
      description: 'Curățare și hidratare cu produse premium, reduce uzura și readuce feeling-ul de piele nouă',
      image: 'images/piele.jpg',
    },
    {
      icon: Shield,
      title: 'FOLIE CERAMICĂ',
      subtitle: 'Protecție Premium CARLEXX',
      description: 'Aplicare profesională de folie ceramică CARLEXX pentru protecție termică superioară, intimitate și aspect elegant al autovehiculului.',
      image: 'images/ceramic.jpg',
    },
    {
      icon: Wrench,
      title: 'POLISH AUTO',
      subtitle: 'Corecție Lac & Luciu',
      description: 'Polish profesional pentru eliminarea zgârieturilor fine și redarea luciului original al vopselei',
      image: 'images/polish.jpg',
    },
  ];

  const handleBookService = (serviceName: string) => {
    window.open('https://wa.me/40784511361', '_blank');
  };

  const { ref: servicesRef, visibleItems: serviceVisibleItems } = useStaggeredScrollAnimation(services.length, { threshold: 0.1 });

  return (
    <section id="services" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(201, 169, 97, 0.1) 2px, rgba(201, 169, 97, 0.1) 4px)`,
        }} />
      </div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <AnimatedSection animation="fade-up" delay={0}>
            <p className="text-xs sm:text-sm uppercase tracking-widest text-[#C9A961] mb-6 font-semibold">SERVICIILE NOASTRE</p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-8 px-4 text-white leading-tight">
              Detalii la care nu facem <span className="text-[#C9A961]">compromis</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={400}>
            <p className="text-base sm:text-lg lg:text-xl text-[#d1d1d1] max-w-3xl mx-auto mt-6 px-4 leading-relaxed">
              Oferim servicii complete de detailing auto pentru a-ți restabili mașina la standardele unui showroom
            </p>
          </AnimatedSection>
        </div>

        <div ref={servicesRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className={`relative h-48 sm:h-56 md:h-64 lg:h-72 rounded-2xl overflow-hidden group cursor-pointer card-shadow hover:card-shadow-hover transition-all duration-700 hover:scale-105 hover:-translate-y-3 glass-card shimmer ${
                  serviceVisibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => handleBookService(service.title)}
              >
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20 group-hover:from-black/75 group-hover:via-black/40 group-hover:to-black/10 transition-all duration-500"></div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#C9A961]/10 via-transparent to-transparent"></div>
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
                  <div className="mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-[#C9A961]/20 backdrop-blur-sm rounded-full">
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-[#C9A961]" />
                    </div>
                  </div>

                  <div className="mb-2">
                    <h3 className="font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl text-white leading-tight">
                      {service.title}
                    </h3>
                    <p className="font-medium text-[#C9A961] text-sm sm:text-base lg:text-lg">
                      {service.subtitle}
                    </p>
                  </div>

                  <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                    <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-2 sm:mb-3">
                      {service.description}
                    </p>
                    <div className="inline-flex items-center text-[#C9A961] font-medium text-xs sm:text-sm">
                      Află Mai Multe
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 border border-[#C9A961]/20 group-hover:border-[#C9A961]/80 rounded-2xl transition-all duration-300 group-hover:glow-gold"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
