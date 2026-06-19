import { motion } from "framer-motion";
import type { Transaction } from "../data/mockData";

interface TransactionsListProps {
  transactions: Transaction[];
}

const statusStyles: Record<Transaction["status"], string> = {
  exécuté: "text-[#2E7D32]",
  "en cours": "text-[#00AEEF] animate-pulse",
  annulé: "text-red-400",
};

export default function TransactionsList({ transactions }: TransactionsListProps) {
  return (
    <div className="space-y-3">
      {transactions.map((tx, i) => (
        <motion.div
          key={tx.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ scale: 1.02, x: 4 }}
          className="group relative flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#00AEEF]/30 transition-all duration-300"
        >
          <div
            className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
              tx.type === "achat"
                ? "bg-[#2E7D32]/20 text-[#2E7D32]"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            {tx.type === "achat" ? "A" : "V"}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-white">{tx.pair}</span>
              <span className="text-xs text-gray-500">{tx.id}</span>
            </div>
            <p className="text-sm text-gray-400 mt-0.5">
              {tx.volume} @ {tx.price}
            </p>
          </div>

          <div className="text-right flex-shrink-0">
            <p
              className={`font-semibold text-sm ${
                tx.pnl.startsWith("+")
                  ? "text-[#2E7D32]"
                  : tx.pnl.startsWith("-")
                  ? "text-red-400"
                  : "text-gray-400"
              }`}
            >
              {tx.pnl}
            </p>
            <p className={`text-xs mt-0.5 ${statusStyles[tx.status]}`}>{tx.status}</p>
          </div>

          <div className="hidden sm:block text-right flex-shrink-0">
            <p className="text-xs text-gray-500">{tx.broker}</p>
          </div>

          <motion.div
            className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-gradient-to-b from-[#00AEEF] to-[#2E7D32] opacity-0 group-hover:opacity-100"
            layoutId={`tx-bar-${tx.id}`}
          />
        </motion.div>
      ))}
    </div>
  );
}
