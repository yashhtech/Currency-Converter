import { useState } from "react";
import { ArrowUpDown, RefreshCw, Activity, Copy, Check, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { CurrencySelect } from "./CurrencySelect";
import type { CurrencyOption } from "../services/api";
import { toast } from "sonner";

interface ConverterCardProps {
  amount: string;
  setAmount: (val: string) => void;
  fromCurrency: CurrencyOption | null;
  setFromCurrency: (opt: CurrencyOption) => void;
  toCurrency: CurrencyOption | null;
  setToCurrency: (opt: CurrencyOption) => void;
  countries: CurrencyOption[];
  isLoading: boolean;
  isRatesLoading: boolean;
  convertedAmount: number;
  currentRate: number;
  lastUpdated: string;
  swapCurrencies: () => void;
  handleRefresh: () => void;
}

export function ConverterCard({
  amount,
  setAmount,
  fromCurrency,
  setFromCurrency,
  toCurrency,
  setToCurrency,
  countries,
  isLoading,
  isRatesLoading,
  convertedAmount,
  currentRate,
  lastUpdated,
  swapCurrencies,
  handleRefresh,
}: ConverterCardProps) {
  const [isSwapping, setIsSwapping] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleSwapClick = () => {
    setIsSwapping(true);
    swapCurrencies();
    setTimeout(() => setIsSwapping(false), 500);
  };

  const handleCopyRate = () => {
    if (!fromCurrency || !toCurrency || !currentRate) return;
    const text = `1 ${fromCurrency.currencyCode} = ${currentRate.toFixed(4)} ${toCurrency.currencyCode}`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    toast.success("Rate copied to clipboard!");
    setTimeout(() => setIsCopied(false), 2000);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    }).format(val);
  };

  // Skeletons loader
  if (isLoading) {
    return (
      <div className="w-full glass-card rounded-3xl p-8 animate-pulse border border-white/5 space-y-8">
        <div className="flex items-center justify-between">
          <div className="h-6 w-36 bg-zinc-800 rounded" />
          <div className="h-8 w-8 bg-zinc-800 rounded-full" />
        </div>
        
        <div className="space-y-6">
          <div className="h-32 bg-zinc-800/40 rounded-2xl" />
          <div className="h-10 w-10 bg-zinc-800 rounded-full mx-auto" />
          <div className="h-32 bg-zinc-800/40 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
      {/* Top Banner: Status & Refresh */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
            Live Exchange Rates
          </span>
        </div>
        
        <button
          onClick={handleRefresh}
          disabled={isRatesLoading}
          className="p-2.5 rounded-xl bg-zinc-900/40 border border-white/5 hover:border-violet-500/30 hover:bg-violet-950/15 text-zinc-400 hover:text-violet-400 transition-all duration-300 disabled:opacity-50 cursor-pointer"
          title="Refresh rates"
        >
          <RefreshCw className={`w-4.5 h-4.5 ${isRatesLoading ? "animate-spin text-violet-400" : ""}`} />
        </button>
      </div>

      {/* Main Conversion Cards stack */}
      <div className="space-y-4 relative">
        
        {/* FROM BLOCK */}
        <div className="p-5 sm:p-6 rounded-2xl bg-zinc-900/30 border border-white/5 space-y-4 text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              From (Source Amount)
            </span>
            {fromCurrency && (
              <span className="text-[10px] font-bold text-zinc-550 uppercase">
                {fromCurrency.countries.length} Country/ies Index
              </span>
            )}
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            {/* Input field */}
            <div className="sm:col-span-7">
              <input
                id="amount-input"
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^\d*\.?\d*$/.test(val)) {
                    setAmount(val);
                  }
                }}
                placeholder="0.00"
                className="w-full bg-transparent text-zinc-100 font-extrabold text-3xl outline-none border-none placeholder-zinc-700 py-1"
              />
            </div>
            
            {/* Selector */}
            <div className="sm:col-span-5">
              <CurrencySelect
                label=""
                options={countries}
                selected={fromCurrency}
                onChange={setFromCurrency}
              />
            </div>
          </div>

          {/* Countries list display */}
          {fromCurrency && fromCurrency.countries.length > 0 && (
            <div className="pt-3.5 border-t border-white/5">
              <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Globe className="w-3 h-3 text-zinc-500" />
                Countries using {fromCurrency.currencyCode}:
              </div>
              <div className="flex flex-wrap gap-2">
                {fromCurrency.countries.map((country) => (
                  <div
                    key={country.code}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-950/60 border border-white/5 text-xs text-zinc-350"
                  >
                    <img
                      src={country.flagUrl}
                      alt={country.name}
                      className="w-4 h-3 object-cover rounded-xs"
                      loading="lazy"
                    />
                    <span className="font-medium">{country.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* SWAP SPACER LINE */}
        <div className="relative flex items-center justify-center my-6 py-2">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-white/5"></div>
          </div>
          <div className="relative z-10">
            <motion.button
              onClick={handleSwapClick}
              type="button"
              className="p-3.5 rounded-full bg-zinc-950 border border-white/10 text-violet-400 hover:text-violet-300 hover:border-violet-500/40 hover:bg-violet-950/30 transition-all duration-350 cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.5)] flex items-center justify-center hover:scale-105"
              animate={isSwapping ? { rotate: 180 } : { rotate: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 14 }}
              title="Swap Currencies"
            >
              <ArrowUpDown className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* TO BLOCK */}
        <div className="p-5 sm:p-6 rounded-2xl bg-zinc-900/30 border border-white/5 space-y-4 text-left relative">
          {isRatesLoading && (
            <div className="absolute inset-0 bg-zinc-950/70 backdrop-blur-xs flex items-center justify-center z-15 rounded-2xl transition-opacity">
              <div className="flex items-center gap-3 text-violet-400">
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span className="text-sm font-semibold tracking-wider uppercase">Loading exchange rates...</span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              To (Converted Amount)
            </span>
            {toCurrency && (
              <span className="text-[10px] font-bold text-zinc-550 uppercase">
                {toCurrency.countries.length} Country/ies Index
              </span>
            )}
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            {/* Output Display */}
            <div className="sm:col-span-7">
              <motion.span 
                className="block text-zinc-150 font-extrabold text-3xl py-1 truncate glow-text select-all"
                key={convertedAmount}
                initial={{ opacity: 0.8 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                {formatCurrency(convertedAmount)}
              </motion.span>
            </div>
            
            {/* Selector */}
            <div className="sm:col-span-5">
              <CurrencySelect
                label=""
                options={countries}
                selected={toCurrency}
                onChange={setToCurrency}
              />
            </div>
          </div>

          {/* Countries list display */}
          {toCurrency && toCurrency.countries.length > 0 && (
            <div className="pt-3.5 border-t border-white/5">
              <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Globe className="w-3 h-3 text-zinc-500" />
                Countries using {toCurrency.currencyCode}:
              </div>
              <div className="flex flex-wrap gap-2">
                {toCurrency.countries.map((country) => (
                  <div
                    key={country.code}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-950/60 border border-white/5 text-xs text-zinc-350"
                  >
                    <img
                      src={country.flagUrl}
                      alt={country.name}
                      className="w-4 h-3 object-cover rounded-xs"
                      loading="lazy"
                    />
                    <span className="font-medium">{country.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quote Banner & Copy actions */}
      {fromCurrency && toCurrency && currentRate > 0 && (
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
          <div className="space-y-1">
            <div className="text-[11px] text-zinc-500 font-semibold uppercase tracking-wider">
              Exchange Rate Info
            </div>
            <div className="text-sm font-bold text-zinc-350 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-zinc-650" />
              <span>
                1 {fromCurrency.currencyCode} = {currentRate.toFixed(6)} {toCurrency.currencyCode}
              </span>
            </div>
            <div className="text-[10px] text-zinc-500 font-medium">
              Refreshed: {lastUpdated ? lastUpdated : "Just now"}
            </div>
          </div>
          
          <button
            onClick={handleCopyRate}
            className="flex items-center justify-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-900 border border-white/5 text-xs text-zinc-400 hover:text-zinc-200 hover:border-violet-500/20 transition-all cursor-pointer self-start sm:self-center"
          >
            {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{isCopied ? "Copied" : "Copy conversion"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
