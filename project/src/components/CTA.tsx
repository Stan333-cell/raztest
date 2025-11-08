import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 px-2">
            Pregătit Să-ți Transformi <span className="text-[#C9A961]">Mașina?</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto mb-6 sm:mb-8 px-4">
            Obține o ofertă personalizată astăzi — ne ocupăm noi de fiecare detaliu.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <a
            href="https://wa.me/40784511361"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-zinc-950 p-6 sm:p-8 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961] transition-all duration-300 text-center group hover:transform hover:-translate-y-2"
          >
            <Phone className="w-10 h-10 sm:w-12 sm:h-12 text-[#C9A961] mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-white font-semibold mb-2 text-sm sm:text-base">WhatsApp</h3>
            <p className="text-[#C9A961] text-base sm:text-lg font-bold">0784 511 361</p>
          </a>

          <div className="bg-zinc-950 p-6 sm:p-8 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961] transition-all duration-300 text-center group hover:transform hover:-translate-y-2">
            <MapPin className="w-10 h-10 sm:w-12 sm:h-12 text-[#C9A961] mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-white font-semibold mb-2 text-sm sm:text-base">Locație</h3>
            <p className="text-gray-400 text-sm sm:text-base">Brașov, Avram Iancu 48A</p>
          </div>

          <div className="bg-zinc-950 p-6 sm:p-8 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961] transition-all duration-300 text-center group hover:transform hover:-translate-y-2">
            <Clock className="w-10 h-10 sm:w-12 sm:h-12 text-[#C9A961] mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-white font-semibold mb-2 text-sm sm:text-base">Program</h3>
            <p className="text-gray-400 text-sm sm:text-base">Luni - Duminică<br />08:00 - 20:00</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#C9A961]/10 to-transparent border border-[#C9A961]/20 rounded-lg p-6 sm:p-8 lg:p-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4 px-2">
            Vino la sediul nostru în Brașov
          </h3>
          <p className="text-gray-300 text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
            Mașina ta merită cel mai bun tratament. Contactează-ne acum pentru o programare sau pentru mai multe informații.
          </p>
          <a
            href="https://wa.me/40784511361"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#C9A961] text-black px-8 sm:px-12 py-3 sm:py-4 rounded-sm text-base sm:text-lg font-bold hover:bg-[#B89951] transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            WhatsApp: 0784 511 361
          </a>
        </div>
      </div>
    </section>
  );
}
