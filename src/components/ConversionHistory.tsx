import { History, Trash2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { RecentConversion } from "../hooks/useCurrencyConverter";

interface ConversionHistoryProps {
  history: RecentConversion[];
  onClear: () => void;
  onSelect: (fromCode: string, toCode: string, amount: string) => void;
}

export function ConversionHistory({
  history,
  onClear,
  onSelect,
}: ConversionHistoryProps) {
  
  // Format numbers to look premium
  const formatVal = (val: number) => {
    return new Intl.NumberFormat(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(val);
  };

  return (
    <div className="space-y-4 text-left">
      {/* Header with Clear Button */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
          <History className="w-4 h-4 text-violet-400" />
          Recent Activity
        </h3>
        {history.length > 0 && (
          <button
            onClick={onClear}
            className="flex items-center gap-1 text-[10px] font-bold text-zinc-500 hover:text-rose-400 transition-colors uppercase tracking-wider cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
      </div>

      {/* History Items list */}
      <div className="relative rounded-2xl bg-zinc-950/20 border border-white/5 overflow-hidden">
        <ul className="divide-y divide-white/5 max-h-[280px] overflow-y-auto">
          <AnimatePresence initial={false}>
            {history.length > 0 ? (
              history.map((item) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="overflow-hidden"
                >
                  <button
                    onClick={() => onSelect(item.fromCode, item.toCode, item.amount.toString())}
                    className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-zinc-900/40 text-left transition-colors duration-150 group cursor-pointer"
                  >
                    {/* Left: Flags & Conversion Path */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center shrink-0">
                        <img
                          src={item.fromFlagUrl}
                          alt={item.fromCode}
                          className="w-5 h-3.5 object-cover rounded-xs border border-white/10 shadow-sm"
                          loading="lazy"
                        />
                        <span className="text-[10px] text-zinc-650 mx-1">/</span>
                        <img
                          src={item.toFlagUrl}
                          alt={item.toCode}
                          className="w-5 h-3.5 object-cover rounded-xs border border-white/10 shadow-sm"
                          loading="lazy"
                        />
                      </div>
                      
                      <div className="flex flex-col leading-tight">
                        <span className="text-xs font-semibold text-zinc-300 group-hover:text-zinc-100 transition-colors">
                          {formatVal(item.amount)} {item.fromCode}
                        </span>
                        <span className="text-[10px] text-zinc-500">
                          Rate: 1 {item.fromCode} = {item.rate.toFixed(4)} {item.toCode}
                        </span>
                      </div>
                    </div>

                    {/* Right: Converted Result & Arrow */}
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col items-end leading-tight">
                        <span className="text-xs font-bold text-violet-400 group-hover:text-violet-300 transition-colors">
                          {formatVal(item.result)} {item.toCode}
                        </span>
                        <span className="text-[9px] text-zinc-550">
                          {item.timestamp}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-700 group-hover:text-violet-400 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </button>
                </motion.li>
              ))
            ) : (
              <div className="py-12 px-4 text-center text-zinc-550 flex flex-col items-center justify-center gap-2">
                <History className="w-7 h-7 text-zinc-700 animate-pulse" />
                <span className="text-xs font-medium">No recent activity found</span>
                <span className="text-[10px] text-zinc-600">Your conversions will be logged here</span>
              </div>
            )}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
