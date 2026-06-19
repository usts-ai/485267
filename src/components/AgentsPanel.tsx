import { motion } from "framer-motion";
import type { Agent } from "../data/mockData";

interface AgentsPanelProps {
  agents: Agent[];
}

const statusConfig: Record<Agent["status"], { color: string; label: string }> = {
  actif: { color: "bg-[#2E7D32]", label: "Actif" },
  veille: { color: "bg-amber-500", label: "Veille" },
  erreur: { color: "bg-red-500", label: "Erreur" },
};

export default function AgentsPanel({ agents }: AgentsPanelProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {agents.map((agent, i) => (
        <motion.div
          key={agent.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.12 }}
          whileHover={{ y: -4 }}
          className="relative p-5 rounded-2xl bg-white/5 border border-white/10 overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#00AEEF]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="relative flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-white">{agent.name}</h4>
                <span className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${statusConfig[agent.status].color} ${agent.status === "actif" ? "animate-pulse" : ""}`} />
                  <span className="text-xs text-gray-400">{statusConfig[agent.status].label}</span>
                </span>
              </div>
              <p className="text-sm text-gray-400 mt-1">{agent.role}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-[#00AEEF]">{agent.tasks}</p>
              <p className="text-xs text-gray-500">tâches</p>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-xs text-gray-400 mb-1.5">
              <span>Charge CPU</span>
              <span>{agent.load}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${
                  agent.load > 70
                    ? "bg-gradient-to-r from-amber-500 to-red-500"
                    : "bg-gradient-to-r from-[#00AEEF] to-[#2E7D32]"
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${agent.load}%` }}
                transition={{ delay: 0.5 + i * 0.15, duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
