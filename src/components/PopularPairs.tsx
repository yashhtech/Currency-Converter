import { TrendingUp, ArrowRightLeft } from "lucide-react";
import { motion } from "framer-motion";

interface PopularPair {
  fromCode: string;
  toCode: string;
  fromName: string;
  toName: string;
  fromFlag: string;
  toFlag: string;
  fromId: string; // The ID in the countries list, e.g. "US-USD"
  toId: string;   // e.g. "EU-EUR"
}

// Popular pairs configuration
const POPULAR_PAIRS: PopularPair[] = [
  { fromCode: "USD", toCode: "EUR", fromName: "US Dollar", toName: "Euro", fromFlag: "us", toFlag: "eu", fromId: "US-USD", toId: "EU-EUR" },
  { fromCode: "USD", toCode: "GBP", fromName: "US Dollar", toName: "British Pound", fromFlag: "us", toFlag: "gb", fromId: "US-USD", toId: "GB-GBP" },
  { fromCode: "EUR", toCode: "GBP", fromName: "Euro", toName: "British Pound", fromFlag: "eu", toFlag: "gb", fromId: "EU-EUR", toId: "GB-GBP" },
  { fromCode: "USD", toCode: "INR", fromName: "US Dollar", toName: "Indian Rupee", fromFlag: "us", toFlag: "in", fromId: "US-USD", toId: "IN-INR" },
  { fromCode: "USD", toCode: "JPY", fromName: "US Dollar", toName: "Japanese Yen", fromFlag: "us", toFlag: "jp", fromId: "US-USD", toId: "JP-JPY" },
  { fromCode: "GBP", toCode: "EUR", fromName: "British Pound", toName: "Euro", fromFlag: "gb", toFlag: "eu", fromId: "GB-GBP", toId: "EU-EUR" },
];

interface PopularPairsProps {
  rates: Record<string, number>;
  onSelectPair: (fromId: string, toId: string) => void;
  isLoading: boolean;
}

export function PopularPairs({ rates, onSelectPair, isLoading }: PopularPairsProps) {
  
  // Calculate cross rate dynamically: Rate(A to B) = Rate(Base to B) / Rate(Base to A)
  const calculateRate = (from: string, to: string): number | null => {
    if (!rates) return null;
    const rateFrom = rates[from];
    const rateTo = rates[to];
    
    if (!rateFrom || !rateTo) return null;
    
    // If the base rates are relative to the current active currency, 
    // this formula works perfectly to compute any cross-currency rate.
    return rateTo / rateFrom;
  };

  if (isLoading || !rates || Object.keys(rates).length === 0) {
    return (
      <div className="space-y-4 text-left">
        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Popular Currency Pairs</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-20 bg-zinc-800/40 rounded-xl animate-pulse border border-white/5" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-left">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-violet-400" />
          Popular Pairs
        </h3>
        <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-widest bg-zinc-900 px-2 py-0.5 rounded-full border border-white/5">
          Instant Cross Rates
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {POPULAR_PAIRS.map((pair) => {
          const rate = calculateRate(pair.fromCode, pair.toCode);
          return (
            <motion.button
              key={`${pair.fromCode}-${pair.toCode}`}
              onClick={() => onSelectPair(pair.fromId, pair.toId)}
              className="flex flex-col justify-between p-3.5 rounded-2xl bg-zinc-900/30 hover:bg-zinc-900/60 border border-white/5 hover:border-violet-500/20 text-left transition-all duration-355 cursor-pointer select-none group relative overflow-hidden"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Glow overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-650/0 to-violet-600/0 group-hover:from-violet-650/5 group-hover:to-cyan-600/5 transition-all duration-500 pointer-events-none" />

              {/* Flags Header */}
              <div className="flex items-center gap-1.5 mb-2 relative">
                <img
                  src={`https://flagcdn.com/w40/${pair.fromFlag}.png`}
                  alt={pair.fromName}
                  className="w-5 h-3.5 object-cover rounded-xs border border-white/10 shadow-sm shrink-0"
                  loading="lazy"
                />
                <ArrowRightLeft className="w-2.5 h-2.5 text-zinc-650 group-hover:text-violet-450 transition-colors" />
                <img
                  src={`https://flagcdn.com/w40/${pair.toFlag}.png`}
                  alt={pair.toName}
                  className="w-5 h-3.5 object-cover rounded-xs border border-white/10 shadow-sm shrink-0"
                  loading="lazy"
                />
              </div>

              {/* Code Pair & calculated Rate */}
              <div className="relative">
                <div className="text-[10px] font-bold text-zinc-500 group-hover:text-zinc-400 transition-colors">
                  {pair.fromCode} → {pair.toCode}
                </div>
                <div className="text-sm sm:text-base font-extrabold text-zinc-200 mt-0.5 tracking-tight group-hover:text-zinc-150 transition-colors">
                  {rate ? rate.toFixed(4) : "—"}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
