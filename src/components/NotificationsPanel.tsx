import { motion, AnimatePresence } from "framer-motion";
import type { Notification } from "../data/mockData";

interface NotificationsPanelProps {
  notifications: Notification[];
}

const typeIcons: Record<Notification["type"], { bg: string; icon: string }> = {
  success: { bg: "bg-[#2E7D32]/20 text-[#2E7D32]", icon: "✓" },
  warning: { bg: "bg-amber-500/20 text-amber-400", icon: "!" },
  info: { bg: "bg-[#00AEEF]/20 text-[#00AEEF]", icon: "i" },
  trade: { bg: "bg-purple-500/20 text-purple-400", icon: "₿" },
};

export default function NotificationsPanel({ notifications }: NotificationsPanelProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Notifications</h3>
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="px-2.5 py-0.5 text-xs font-bold bg-[#00AEEF] text-white rounded-full"
          >
            {unreadCount} nouvelles
          </motion.span>
        )}
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar pr-1">
        <AnimatePresence>
          {notifications.map((notif, i) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ x: -4 }}
              className={`relative p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                notif.read
                  ? "bg-white/3 border-white/5"
                  : "bg-[#002D62]/40 border-[#00AEEF]/20"
              }`}
            >
              {!notif.read && (
                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 bg-[#00AEEF] rounded-full"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              )}
              <div className="flex gap-3">
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${typeIcons[notif.type].bg}`}
                >
                  {typeIcons[notif.type].icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm">{notif.title}</p>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">{notif.message}</p>
                  <p className="text-xs text-gray-500 mt-2">{notif.time}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
