import { motion } from "framer-motion";

interface BrokerIntegrationsProps {
  brokers: { name: string; status: string; latency: string }[];
}

export default function BrokerIntegrations({ brokers }: BrokerIntegrationsProps) {
  const configItems = [
    { label: "Risque max par trade", value: "2%" },
    { label: "Exposition totale max", value: "85%" },
    { label: "Stop-loss automatique", value: "Activé" },
    { label: "Take-profit dynamique", value: "Activé" },
    { label: "Mode copy trading", value: "Semi-autonome" },
    { label: "Intervalle de scan", value: "500ms" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div>
        <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Intégrations API Courtiers
        </h4>
        <div className="space-y-3">
          {brokers.map((broker, i) => (
            <motion.div
              key={broker.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#002D62] flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#00AEEF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{broker.name}</p>
                  <p className="text-xs text-gray-500">API REST + WebSocket</p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2E7D32]/20 text-[#2E7D32] text-xs font-medium">
                  <span className="w-1.5 h-1.5 bg-[#2E7D32] rounded-full animate-pulse" />
                  {broker.status}
                </span>
                <p className="text-xs text-gray-500 mt-1">{broker.latency}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Paramètres de Trading
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {configItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              whileHover={{ borderColor: "rgba(0, 174, 239, 0.3)" }}
              className="p-3 rounded-xl bg-white/5 border border-white/10 transition-colors"
            >
              <p className="text-xs text-gray-500">{item.label}</p>
              <p className="text-sm font-semibold text-white mt-1">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
