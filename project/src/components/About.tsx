import { Award, Users, Shield } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-gradient-to-b from-zinc-950 via-black to-zinc-950 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(201, 169, 97, 0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-[#C9A961]/10 rounded-lg transform rotate-3" />
            <img
              src="https://images.pexels.com/photos/6873875/pexels-photo-6873875.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Răzvan Detailing Team"
              className="relative rounded-lg shadow-2xl w-full object-cover h-64 sm:h-80 md:h-96 lg:h-[500px]"
            />
          </div>

          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
              Descoperă <span className="text-[#C9A961]">Răzvan Detailing</span>
            </h2>

            <p className="text-gray-400 text-base sm:text-lg mb-4 sm:mb-6 leading-relaxed">
              Răzvan Detailing Brașov este echipa ta de încredere pentru servicii premium de detailing auto.
              Vino la sediul nostru de pe Avram Iancu 48A pentru a-ți oferi cele mai bune
              servicii de curățare și protecție auto.
            </p>

            <p className="text-gray-400 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
              Cu experiență vastă și pasiune pentru fiecare detaliu, transformăm aspectul mașinii tale,
              aducându-i strălucirea și protecția pe care o merită. Folosim doar produse premium și tehnici
              profesionale pentru rezultate excepționale.
            </p>

            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              <div className="text-center p-3 sm:p-6 bg-black/50 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961]/50 transition-all duration-300">
                <Award className="w-8 h-8 sm:w-12 sm:h-12 text-[#C9A961] mx-auto mb-2 sm:mb-3" />
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">5+</h3>
                <p className="text-gray-400 text-xs sm:text-sm">Ani Experiență</p>
              </div>

              <div className="text-center p-3 sm:p-6 bg-black/50 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961]/50 transition-all duration-300">
                <Shield className="w-8 h-8 sm:w-12 sm:h-12 text-[#C9A961] mx-auto mb-2 sm:mb-3" />
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">100%</h3>
                <p className="text-gray-400 text-xs sm:text-sm">Garanție Calitate</p>
              </div>

              <div className="text-center p-3 sm:p-6 bg-black/50 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961]/50 transition-all duration-300">
                <Users className="w-8 h-8 sm:w-12 sm:h-12 text-[#C9A961] mx-auto mb-2 sm:mb-3" />
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">500+</h3>
                <p className="text-gray-400 text-xs sm:text-sm">Clienți Fericiți</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
