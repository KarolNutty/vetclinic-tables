import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import PawIcon from "./PawIcon";

const ClinicNavbar = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center shadow-md shadow-emerald-200">
            <PawIcon className="w-5 h-5 text-white" />
          </div>
          <div>
            <div
              className="font-bold text-slate-800 leading-tight text-sm sm:text-base"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Amor & Patas
            </div>
            <div className="text-xs text-slate-500 leading-tight hidden sm:block">
              Clínica Veterinária
            </div>
          </div>
        </div>

        {/* Nav links — hidden on mobile */}
        <nav className="hidden md:flex items-center gap-8">
          {["Início", "Serviços", "Sobre nós", "Contato"].map((item) => (
            <button
              key={item}
              className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors duration-200"
            >
              {item}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md shadow-emerald-200 transition-colors duration-200"
        >
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">Ligar agora</span>
        </motion.button>
      </div>
    </motion.header>
  );
};

export default ClinicNavbar;
