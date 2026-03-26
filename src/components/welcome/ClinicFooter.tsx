import { Heart, MapPin, Phone, Clock } from "lucide-react";
import PawIcon from "./PawIcon";

const ClinicFooter = () => {
  return (
    <footer className="bg-slate-800 text-slate-300 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center">
                <PawIcon className="w-5 h-5 text-white" />
              </div>
              <span
                className="text-white font-bold text-lg leading-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Amor & Patas
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Clínica Veterinária dedicada a oferecer o melhor cuidado para seu pet com amor e responsabilidade.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white font-semibold mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Contato
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                (11) 99999-0000
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                Rua das Flores, 123 — Centro, São Paulo
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4
              className="text-white font-semibold mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Horário de Atendimento
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                Seg — Sex: 8h às 18h
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                Sábados: 8h às 13h
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <span>© 2025 Amor & Patas Clínica Veterinária. Todos os direitos reservados.</span>
          <span className="flex items-center gap-1.5">
            Feito com <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" /> para todos os pets
          </span>
        </div>
      </div>
    </footer>
  );
};

export default ClinicFooter;
