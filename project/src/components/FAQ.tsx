import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      question: 'Cât durează un serviciu complet de detailing?',
      answer: 'Durata depinde de pachetul ales și starea vehiculului. Un pachet Basic durează aproximativ 1-2 ore, pachetul Premium 2-3 ore, iar pachetul Ultimate poate dura 4-5 ore. Suntem meticuși și nu grăbim procesul pentru a asigura cele mai bune rezultate.'
    },
    {
      question: 'Oferim servicii mobile în Brașov?',
      answer: 'Da! Efectuăm lucrari în Brașov și împrejurimi. Venim direct la tine acasă, la birou sau poți aduce mașina la sediul nostru. Nu mai trebuie să pierzi timpul la cozi la spălătorii auto clasice.'
    },
    {
      question: 'Puteți îndepărta zgârieturile de pe mașină?',
      answer: 'Depinde de adâncimea zgârieturilor. Zgârieturile superficiale și swirl marks pot fi îndepărtate prin polish profesional. Pentru zgârieturile mai adânci care pătrund în primer sau metal, este nevoie de vopsire profesională. Evaluăm fiecare caz și oferim recomandări oneste.'
    },
    {
      question: 'Ce tip de ceramic coating folosiți?',
      answer: 'Folosim produse CARLEXX certificate, care oferă protecție de 2-5 ani în funcție de pachetul ales. Ceramic coating-ul protejează împotriva UV, poluării și facilitează curățarea.'
    },
    {
      question: 'Oferiți garanție pentru serviciile prestate?',
      answer: 'Da! Oferim garanție de satisfacție 100%. Dacă nu ești mulțumit de rezultat, revenim și corectăm orice problemă gratuit. Calitatea serviciilor noastre și satisfacția clientului sunt prioritățile noastre principale.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const { ref: faqsRef, visibleItems: faqVisibleItems } = useStaggeredScrollAnimation(faqs.length, { threshold: 0.2 });

  return (
    <section id="faq" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <AnimatedSection animation="fade-up" delay={0}>
            <p className="text-xs sm:text-sm uppercase tracking-widest text-[#C9A961] mb-6 font-semibold">ÎNTREBĂRI FRECVENTE</p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight">
              Întrebari? <span className="text-[#C9A961]">Raspunsuri.</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={400}>
            <p className="text-[#d1d1d1] text-base sm:text-lg lg:text-xl leading-relaxed px-2">
              Răspunsuri la cele mai comune întrebări despre serviciile noastre
            </p>
          </AnimatedSection>
        </div>

        <div ref={faqsRef} className="space-y-4 sm:space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-black/60 glass-card border border-[#C9A961]/30 rounded-xl overflow-hidden hover:border-[#C9A961]/70 transition-all duration-700 card-shadow hover:card-shadow-hover hover:-translate-y-1 shimmer ${
                faqVisibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-zinc-950/50 transition-colors duration-200"
              >
                <h3 className="text-base sm:text-lg font-semibold text-white pr-3 sm:pr-4 transition-colors duration-200">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 sm:w-6 sm:h-6 text-[#C9A961] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 border-t border-[#C9A961]/10">
                  <p className="text-[#d1d1d1] text-sm sm:text-base leading-relaxed pt-3 sm:pt-4">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <AnimatedSection animation="fade-up" delay={0}>
          <div className="mt-12 sm:mt-16 lg:mt-20 text-center">
            <p className="text-[#d1d1d1] mb-6 sm:mb-8 text-lg sm:text-xl">Mai ai întrebări?</p>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-[#C9A961] font-semibold hover:text-[#B89951] transition-all duration-200 inline-flex items-center text-base sm:text-lg group relative hover:scale-105 hover:-translate-y-0.5"
            >
              <span>Contactează-ne</span>
              <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-200">→</span>
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#C9A961] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
