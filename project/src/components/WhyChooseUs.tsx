import { CheckCircle } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

export default function WhyChooseUs() {
  const features = [
    'Produse CARLEXX certificate',
    'Echipă de specialiști cu experiență vastă',
    'Tehnici avansate de detailing',
    'Garanție de satisfacție 100%',
    'Excelență în fiecare detaliu',
    'Transformăm vehiculele cu precizie și dedicare'
  ];

  const statistics = [
    {
      number: '5+',
      label: 'Ani Experiență',
    },
    {
      number: '500+',
      label: 'Clienți Mulțumiți',
    },
    {
      number: '100%',
      label: 'Satisfacție Garantată',
    },
  ];

  const { ref: featuresRef, visibleItems: featureVisibleItems } = useStaggeredScrollAnimation(features.length, { threshold: 0.2 });
  const { ref: statsRef, visibleItems: statsVisibleItems } = useStaggeredScrollAnimation(statistics.length, { threshold: 0.2 });

  const handleLearnMore = () => {
    const contact = document.querySelector('#contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="why-choose-us" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, transparent 48%, rgba(201, 169, 97, 0.1) 49%, rgba(201, 169, 97, 0.1) 51%, transparent 52%)`,
          backgroundSize: '20px 20px',
        }} />
      </div>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          <AnimatedSection animation="fade-right" className="relative z-10">
            <AnimatedSection animation="fade-up" delay={0}>
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl mb-6 sm:mb-8 lg:mb-10">
                <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[600px] bg-gradient-to-br from-zinc-900 to-black flex items-center justify-center">
                  <video
  className="w-full h-full object-cover"
  autoPlay
  loop
  muted
  playsInline
>
  <source src="/videos/about.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
<div className="absolute inset-0 bg-black/40"></div>

                </div>

                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 lg:top-6 lg:left-6 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 sm:px-4 sm:py-2">
                  <span className="font-semibold text-black text-xs sm:text-sm">
                    Procesul Nostru
                  </span>
                </div>
              </div>
            </AnimatedSection>

            <div ref={statsRef} className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              {statistics.map((stat, index) => (
                <div
                  key={index}
                  className={`bg-zinc-900/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 text-center card-shadow hover:card-shadow-hover border border-[#C9A961]/20 hover:border-[#C9A961]/60 transition-all duration-700 hover:-translate-y-2 ${
                    statsVisibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="font-bold text-lg sm:text-xl lg:text-2xl text-[#C9A961] mb-1 sm:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 text-xs sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-left" className="relative z-10">
            <AnimatedSection animation="fade-up" delay={0}>
              <p className="text-xs sm:text-sm uppercase tracking-widest text-[#C9A961] mb-6 font-semibold">DE CE NOI?</p>
              <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 sm:mb-8 leading-tight text-white">
                Nu este doar un detailing auto.{' '}
                <span className="text-[#C9A961]">Este artă automotivă.</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <p className="text-base sm:text-lg lg:text-xl text-[#d1d1d1] mb-8 sm:mb-10 lg:mb-12 leading-relaxed">
                Răzvan Detailing s-a născut din pasiunea pentru automobile și dorința de a oferi
                servicii de detailing care depășesc așteptările. Cu echipă de specialiști
                dedicați și utilizând cele mai avansate tehnici din industrie, transformăm
                fiecare vehicul într-o operă de artă în sediul nostru din Brașov.
              </p>
            </AnimatedSection>

            <div ref={featuresRef} className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 lg:mb-10">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-start transition-all duration-700 ${
                    featureVisibleItems[index] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A961] mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-[#d1d1d1] text-sm sm:text-base">{feature}</span>
                </div>
              ))}
            </div>

            <AnimatedSection animation="fade-up" delay={400}>
              <button
                onClick={handleLearnMore}
                className="w-full sm:w-auto bg-[#C9A961] hover:bg-[#B89951] text-black font-semibold px-10 py-5 rounded-xl transition-all duration-300 glow-gold hover:glow-gold-strong hover:scale-105 hover:-translate-y-1 text-sm sm:text-base relative overflow-hidden group shimmer"
              >
                <span className="relative z-10">Despre Noi</span>
              </button>
            </AnimatedSection>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
