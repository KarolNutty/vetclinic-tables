import { motion } from "framer-motion";
import { Heart, Star, Shield } from "lucide-react";

const features = [
  {
    icon: Heart,
    iconColor: "text-pink-500",
    iconBg: "bg-pink-100",
    borderColor: "border-pink-200",
    title: "Atendimento Humanizado",
    description:
      "Tratamos cada animal como único. Nossa equipe escuta você com atenção e trata seu pet com todo o carinho que ele merece.",
    accent: "from-pink-400 to-rose-400",
  },
  {
    icon: Star,
    iconColor: "text-amber-500",
    iconBg: "bg-amber-100",
    borderColor: "border-amber-200",
    title: "Profissionais Especializados",
    description:
      "Médicos veterinários com formação avançada, sempre atualizados com as melhores práticas e tecnologias em saúde animal.",
    accent: "from-amber-400 to-orange-400",
  },
  {
    icon: Shield,
    iconColor: "text-emerald-500",
    iconBg: "bg-emerald-100",
    borderColor: "border-emerald-200",
    title: "Ambiente Seguro e Confortável",
    description:
      "Espaço cuidadosamente projetado para reduzir o estresse dos animais, com salas tranquilas e higienizadas para cada tipo de atendimento.",
    accent: "from-emerald-400 to-teal-400",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-emerald-100 text-emerald-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Por que nos escolher?
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            O cuidado que seu pet merece
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            Mais do que uma clínica — somos um lar de confiança para você e seu melhor amigo.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid sm:grid-cols-3 gap-8"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
                className={`relative bg-white border ${feature.borderColor} rounded-3xl p-8 shadow-md transition-all duration-300 cursor-default`}
              >
                {/* Gradient top bar */}
                <div className={`absolute top-0 left-8 right-8 h-1 rounded-b-full bg-gradient-to-r ${feature.accent} opacity-70`} />

                {/* Icon */}
                <div className={`w-14 h-14 ${feature.iconBg} rounded-2xl flex items-center justify-center mb-5 shadow-sm`}>
                  <Icon className={`w-7 h-7 ${feature.iconColor}`} />
                </div>

                {/* Text */}
                <h3
                  className="text-xl font-bold text-slate-800 mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {feature.title}
                </h3>
                <p className="text-slate-500 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
