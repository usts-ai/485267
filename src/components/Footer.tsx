import { motion } from "framer-motion";

const socialLinks = [
  { name: "LinkedIn", icon: "in" },
  { name: "Twitter", icon: "X" },
  { name: "GitHub", icon: "GH" },
  { name: "Discord", icon: "DC" },
];

const footerLinks = [
  {
    title: "Plateforme",
    links: ["Tableau de bord", "Signaux", "Transactions", "Agents"],
  },
  {
    title: "Ressources",
    links: ["Documentation API", "Guide FastAPI", "Docker", "Support"],
  },
  {
    title: "Légal",
    links: ["Mentions légales", "Politique de confidentialité", "CGU", "Avertissement risques"],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/10 bg-[#001a3d]/80 backdrop-blur-xl">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -bottom-1/2 left-1/4 w-96 h-96 bg-[#00AEEF]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 right-1/4 w-96 h-96 bg-[#2E7D32]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00AEEF] to-[#2E7D32] flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-white text-lg">TradeBot</p>
                <p className="text-xs text-gray-400">Robot de copy trading semi-autonome</p>
              </div>
            </motion.div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Architecture multi-agents Python · FastAPI · asyncio · Docker.
              Trading automatisé sécurisé avec intégration Pepperstone et IBKR.
            </p>

            <div className="flex gap-3 mt-6">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.name}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-[#00AEEF] hover:border-[#00AEEF]/30 transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.1 }}
            >
              <h4 className="font-semibold text-white text-sm mb-4">{group.title}</h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-sm text-gray-400 hover:text-[#00AEEF] transition-colors inline-block"
                      whileHover={{ x: 4 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-gray-500 text-center sm:text-left">
            © 2026 TradeBot. Tous droits réservés. Le trading comporte des risques de perte en capital.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <motion.span whileHover={{ color: "#00AEEF" }} className="cursor-pointer transition-colors">
              Statut système
            </motion.span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#2E7D32] rounded-full animate-pulse" />
              Opérationnel
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
