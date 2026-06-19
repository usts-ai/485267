import { motion } from "framer-motion";
import type { Signal } from "../data/mockData";

interface SignalsTableProps {
  signals: Signal[];
}

const statusColors: Record<Signal["status"], string> = {
  validé: "bg-[#2E7D32]/20 text-[#2E7D32] border-[#2E7D32]/30",
  "en attente": "bg-amber-500/20 text-amber-400 border-amber-500/30",
  rejeté: "bg-red-500/20 text-red-400 border-red-500/30",
};

export default function SignalsTable({ signals }: SignalsTableProps) {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0">
      <table className="w-full min-w-[600px]">
        <thead>
          <tr className="border-b border-white/10">
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Paire</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Type</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Source</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Confiance</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Indicateur</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Statut</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Heure</th>
          </tr>
        </thead>
        <tbody>
          {signals.map((signal, i) => (
            <motion.tr
              key={signal.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ backgroundColor: "rgba(0, 174, 239, 0.05)" }}
              className="border-b border-white/5 transition-colors cursor-pointer"
            >
              <td className="py-4 px-4">
                <span className="font-semibold text-white">{signal.pair}</span>
                <span className="block text-xs text-gray-500">{signal.id}</span>
              </td>
              <td className="py-4 px-4">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold uppercase ${
                    signal.type === "achat"
                      ? "bg-[#2E7D32]/20 text-[#2E7D32]"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {signal.type === "achat" ? "▲" : "▼"} {signal.type}
                </span>
              </td>
              <td className="py-4 px-4 text-sm text-gray-300">{signal.source}</td>
              <td className="py-4 px-4">
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#00AEEF] to-[#2E7D32] rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${signal.confidence}%` }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
                    />
                  </div>
                  <span className="text-sm font-medium text-white">{signal.confidence}%</span>
                </div>
              </td>
              <td className="py-4 px-4 text-sm text-gray-400">{signal.indicator}</td>
              <td className="py-4 px-4">
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[signal.status]}`}>
                  {signal.status}
                </span>
              </td>
              <td className="py-4 px-4 text-sm text-gray-400">{signal.time}</td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
