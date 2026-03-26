import { motion } from "framer-motion";
import { Heart, Phone } from "lucide-react";
import PawIcon from "./PawIcon";
import DogIllustration from "./DogIllustration";
import CatIllustration from "./CatIllustration";

const floatVariants = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },
};

const floatVariantsSlow = {
  animate: {
    y: [0, -7, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
  },
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-sky-50 via-amber-50 to-pink-50">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-sky-200/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-200/40 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl" />

      {/* Floating decorative paws */}
      <motion.div
        variants={floatVariants}
        animate="animate"
        className="absolute top-20 right-16 text-pink-300/60 hidden lg:block"
      >
        <PawIcon className="w-12 h-12" />
      </motion.div>
      <motion.div
        variants={floatVariantsSlow}
        animate="animate"
        className="absolute top-40 left-12 text-sky-300/60 hidden lg:block"
      >
        <PawIcon className="w-8 h-8" />
      </motion.div>
      <motion.div
        variants={floatVariants}
        animate="animate"
        style={{ transition: "all 0.3s", animationDelay: "1.5s" }}
        className="absolute bottom-32 left-20 text-emerald-300/60 hidden lg:block"
      >
        <PawIcon className="w-10 h-10" />
      </motion.div>

      <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-pink-200 rounded-full px-4 py-2 mb-6 shadow-sm"
            >
              <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
              <span className="text-sm font-medium text-pink-600">
                Bem-vindos à Amor & Patas
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Cuidando do seu{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">
                melhor amigo
              </span>{" "}
              com amor 💛
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-lg text-slate-500 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              Saúde, carinho e confiança para cada patinha. Sua família de quatro patas merece o melhor cuidado — e é exatamente isso que oferecemos.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0 12px 32px rgba(16,185,129,0.25)" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold px-7 py-4 rounded-2xl shadow-lg shadow-emerald-200 transition-all duration-200"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Agendar Consulta
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0 12px 32px rgba(37,211,102,0.25)" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 bg-white text-emerald-600 font-semibold px-7 py-4 rounded-2xl border-2 border-emerald-200 shadow-md transition-all duration-200 hover:bg-emerald-50"
              >
                <Phone className="w-5 h-5" />
                Falar no WhatsApp
              </motion.button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="flex items-center gap-6 mt-10 justify-center lg:justify-start"
            >
              {[
                { value: "500+", label: "Pacientes felizes" },
                { value: "10 anos", label: "De experiência" },
                { value: "100%", label: "Amor & cuidado" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-xl font-bold text-slate-800" style={{ fontFamily: "var(--font-heading)" }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Illustrations */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            {/* Background card */}
            <div className="relative w-full max-w-md aspect-square">
              {/* Main circle background */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-pink-50 to-emerald-100 rounded-full shadow-2xl shadow-sky-200/50" />

              {/* Dog */}
              <motion.div
                variants={floatVariantsSlow}
                animate="animate"
                className="absolute bottom-10 left-6"
              >
                <DogIllustration className="w-44 h-44 drop-shadow-lg" />
              </motion.div>

              {/* Cat */}
              <motion.div
                variants={floatVariants}
                animate="animate"
                className="absolute top-10 right-6"
              >
                <CatIllustration className="w-40 h-40 drop-shadow-lg" />
              </motion.div>

              {/* Heart floating */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <Heart className="w-14 h-14 text-pink-400 fill-pink-300 drop-shadow-md" />
              </motion.div>

              {/* Paw small accents */}
              <motion.div
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-16 left-10 text-amber-400/70"
              >
                <PawIcon className="w-7 h-7" />
              </motion.div>
              <motion.div
                animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.08, 1] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
                className="absolute bottom-16 right-10 text-pink-400/70"
              >
                <PawIcon className="w-6 h-6" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 80 L0 40 Q360 0 720 40 Q1080 80 1440 40 L1440 80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
