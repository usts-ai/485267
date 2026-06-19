import { motion } from "framer-motion";

const steps = [
  {
    id: 1,
    title: "Réception des signaux",
    description: "Écoute continue des sources de trading",
    icon: "📡",
    active: true,
  },
  {
    id: 2,
    title: "Filtre de confirmation",
    description: "Validation par indicateurs techniques",
    icon: "🔍",
    active: true,
  },
  {
    id: 3,
    title: "Exécution des ordres",
    description: "Passage sécurisé via API courtier",
    icon: "⚡",
    active: true,
  },
];

export default function WorkflowPipeline() {
  return (
    <div className="relative">
      <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2" />
      <motion.div
        className="hidden md:block absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-[#00AEEF] to-[#2E7D32] -translate-y-1/2"
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.2 }}
            className="relative text-center"
          >
            <motion.div
              className="relative z-10 w-16 h-16 mx-auto rounded-2xl bg-[#002D62] border-2 border-[#00AEEF]/50 flex items-center justify-center text-2xl shadow-lg shadow-[#00AEEF]/20"
              whileHover={{ scale: 1.1, rotate: 5 }}
              animate={step.active ? { boxShadow: ["0 0 20px rgba(0,174,239,0.2)", "0 0 40px rgba(0,174,239,0.4)", "0 0 20px rgba(0,174,239,0.2)"] } : {}}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              {step.icon}
              {step.active && (
                <motion.div
                  className="absolute -top-1 -right-1 w-4 h-4 bg-[#2E7D32] rounded-full border-2 border-[#002D62]"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
              )}
            </motion.div>
            <h4 className="mt-4 font-bold text-white">{step.title}</h4>
            <p className="mt-1 text-sm text-gray-400">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
