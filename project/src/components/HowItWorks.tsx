import { Phone, Calendar, Car, Sparkles } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

export default function HowItWorks() {
  const steps = [
    {
      icon: <Phone className="w-12 h-12" />,
      number: '01',
      title: 'Spune-ne ce ai nevoie',
      description: 'Îți ascultăm dorințele și găsim soluția perfectă pentru mașina ta.'
    },
    {
      icon: <Calendar className="w-12 h-12" />,
      number: '02',
      title: 'Alege când și unde',
      description: 'Ne putem deplasa la tine, acasă, la birou, sau te așteptăm cu drag la sediul nostru pentru servicii rapide și profesionale.'
    },
    {
      icon: <Car className="w-12 h-12" />,
      number: '03',
      title: 'Relaxează-te',
      description: 'În timp ce noi transformăm mașina ta, tu te poți ocupa de treburile tale sau poți să te relaxezi.'
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      number: '04',
      title: 'Bucură-te de rezultat',
      description: 'Mașina ta strălucește ca nouă! Calitate impecabilă și satisfacție garantată.'
    }
  ];

  const { ref: stepsRef, visibleItems: stepVisibleItems } = useStaggeredScrollAnimation(steps.length, { threshold: 0.2 });

  return (
    <section id="how-it-works" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <AnimatedSection animation="fade-up" delay={0}>
            <p className="text-xs sm:text-sm uppercase tracking-widest text-[#C9A961] mb-6 font-semibold">CUM FUNCȚIONEAZĂ</p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
              Simplu. Rapid. <span className="text-[#C9A961]">Profesional.</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={400}>
            <p className="text-[#d1d1d1] text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
              Proces simplu și transparent. În 4 pași simpli, mașina ta va arăta impecabil.
            </p>
          </AnimatedSection>
        </div>

        <div ref={stepsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative bg-black/60 glass-card p-8 rounded-xl border border-[#C9A961]/30 hover:border-[#C9A961]/70 transition-all duration-700 hover:transform hover:-translate-y-3 card-shadow hover:card-shadow-hover group shimmer ${
                stepVisibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="absolute -top-2 -right-0 text-7xl font-bold text-[#C9A961]/5 group-hover:text-[#C9A961]/10 transition-colors duration-300">
                {step.number}
              </div>

              <div className="absolute inset-0 bg-gradient-to-br from-[#C9A961]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none" />

              <div className="relative z-10">
                <div className="text-[#C9A961] mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {step.icon}
                </div>

                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#C9A961] transition-colors duration-300">{step.title}</h3>

                <p className="text-[#d1d1d1] leading-relaxed group-hover:text-white transition-colors duration-300">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform translate-x-1/2 -translate-y-1/2">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-[#C9A961]/30 to-transparent" />
                </div>
              )}
            </div>
          ))}
        </div>

        <AnimatedSection animation="fade-up" delay={0}>
          <div className="mt-24 text-center">
            <div className="inline-block glass-card border border-[#C9A961]/30 rounded-xl px-12 py-10 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1">
              <p className="text-[#d1d1d1] text-xl leading-relaxed">
                <span className="text-[#C9A961] font-bold">Scapi de drumuri și cozi</span>, noi venim la tine!{' '}
                <span className="text-white font-semibold">Rapid, comod și fără stres.</span>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
