import { useState } from "react";
import { motion } from "framer-motion";
import type { ChartPoint } from "../data/mockData";

interface PerformanceChartProps {
  data: ChartPoint[];
}

export default function PerformanceChart({ data }: PerformanceChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const maxValue = Math.max(...data.map((d) => d.value));
  const chartHeight = 200;
  const chartWidth = 100;
  const padding = 10;

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (chartWidth - padding * 2);
    const y = chartHeight - padding - ((d.value / maxValue) * (chartHeight - padding * 2));
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${chartHeight - padding} L ${points[0].x} ${chartHeight - padding} Z`;

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Performance Hebdomadaire</h3>
          <p className="text-sm text-gray-400">PnL cumulé en euros</p>
        </div>
        <div className="flex gap-2">
          {["7J", "30J", "90J"].map((period, i) => (
            <button
              key={period}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-300 ${
                i === 0
                  ? "bg-[#00AEEF] text-white"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[220px] sm:h-[260px]">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00AEEF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00AEEF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00AEEF" />
              <stop offset="100%" stopColor="#2E7D32" />
            </linearGradient>
          </defs>

          {[0, 25, 50, 75, 100].map((pct) => (
            <line
              key={pct}
              x1={padding}
              y1={chartHeight - padding - (pct / 100) * (chartHeight - padding * 2)}
              x2={chartWidth - padding}
              y2={chartHeight - padding - (pct / 100) * (chartHeight - padding * 2)}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="0.3"
            />
          ))}

          <motion.path
            d={areaPath}
            fill="url(#areaGradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          />

          <motion.path
            d={linePath}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {points.map((p, i) => (
            <g key={p.label}>
              <motion.circle
                cx={p.x}
                cy={p.y}
                r={hoveredIndex === i ? 3 : 1.5}
                fill={hoveredIndex === i ? "#00AEEF" : "#2E7D32"}
                stroke="white"
                strokeWidth="0.5"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-pointer"
              />
            </g>
          ))}
        </svg>

        {hoveredIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#002D62]/95 backdrop-blur-sm border border-[#00AEEF]/30 rounded-xl px-4 py-2 text-center shadow-xl z-10"
            style={{ left: `${(hoveredIndex / (data.length - 1)) * 80 + 10}%` }}
          >
            <p className="text-xs text-gray-400">{data[hoveredIndex].label}</p>
            <p className="text-lg font-bold text-[#00AEEF]">{data[hoveredIndex].value.toLocaleString("fr-FR")} €</p>
            <p className="text-xs text-gray-500">{data[hoveredIndex].volume} trades</p>
          </motion.div>
        )}
      </div>

      <div className="flex justify-between mt-2 px-1">
        {data.map((d) => (
          <span key={d.label} className="text-xs text-gray-500">
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}
