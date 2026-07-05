import { Coins, ShieldCheck, Activity } from "lucide-react";
import { Toaster } from "sonner";
import { useCurrencyConverter } from "./hooks/useCurrencyConverter";
import { ConverterCard } from "./components/ConverterCard";
import { PopularPairs } from "./components/PopularPairs";
import { ConversionHistory } from "./components/ConversionHistory";

function App() {
  const {
    amount,
    setAmount,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    countries,
    rates,
    isLoading,
    isRatesLoading,
    lastUpdated,
    convertedAmount,
    currentRate,
    swapCurrencies,
    handleRefresh,
    recentConversions,
    clearHistory,
    selectPair,
  } = useCurrencyConverter();

  // Handler for when user selects a conversion from history to re-populate the card
  const handleSelectHistoryItem = (fromCode: string, toCode: string, amountVal: string) => {
    // Find matching country options based on currency codes
    const fromOpt = countries.find(c => c.currencyCode === fromCode);
    const toOpt = countries.find(c => c.currencyCode === toCode);
    
    if (fromOpt && toOpt) {
      setFromCurrency(fromOpt);
      setToCurrency(toOpt);
      setAmount(amountVal);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col justify-between relative grid-bg overflow-x-hidden">
      {/* Toast Notifications Provider */}
      <Toaster theme="dark" position="top-right" closeButton richColors />

      {/* Decorative Glow Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-violet-900/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none animate-float" />
      
      {/* Navigation Header */}
      <header className="border-b border-white/5 bg-zinc-950/40 backdrop-blur-md relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-950/50">
              <Coins className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-extrabold text-zinc-100 tracking-tight leading-none">
                VERTU
              </span>
              <span className="text-[10px] font-bold text-violet-400 tracking-widest uppercase leading-none mt-1">
                Exchange
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-zinc-900/40 border border-white/5 text-xs text-zinc-400 font-semibold uppercase tracking-wider">
              <Activity className="w-3.5 h-3.5 text-emerald-450 animate-pulse" />
              API Node: Online
            </div>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Docs
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 py-10 sm:py-16 relative z-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 space-y-12">
          
          {/* Hero Section */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h1 className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-500 tracking-tight leading-none">
              Global conversions, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                calculated instantly.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 font-medium max-w-lg mx-auto leading-relaxed">
              Real-time foreign exchange rates for over 160 currencies. Experience zero-latency fintech conversions with dynamic country indexing.
            </p>
          </div>

          {/* Converter Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left/Main Column: Converter Card */}
            <div className="lg:col-span-8">
              <ConverterCard
                amount={amount}
                setAmount={setAmount}
                fromCurrency={fromCurrency}
                setFromCurrency={setFromCurrency}
                toCurrency={toCurrency}
                setToCurrency={setToCurrency}
                countries={countries}
                isLoading={isLoading}
                isRatesLoading={isRatesLoading}
                convertedAmount={convertedAmount}
                currentRate={currentRate}
                lastUpdated={lastUpdated}
                swapCurrencies={swapCurrencies}
                handleRefresh={handleRefresh}
              />
            </div>

            {/* Right/Side Column: Stats & Side panels */}
            <div className="lg:col-span-4 space-y-8">
              {/* Popular Pairs Panel */}
              <PopularPairs
                rates={rates}
                onSelectPair={selectPair}
                isLoading={isLoading}
              />

              {/* Conversion History Panel */}
              <ConversionHistory
                history={recentConversions}
                onClear={clearHistory}
                onSelect={handleSelectHistoryItem}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 bg-zinc-950/40 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 text-xs text-zinc-550 font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-zinc-550" />
            SECURE SSL EXCHANGE • NO CUSTOM FEES
          </div>
          
          <div className="text-xs text-zinc-600 font-medium text-center sm:text-right">
            © {new Date().getFullYear()} Vertu Exchange. Rates for informational purposes.
            <br />
            Data combined from REST Countries & ExchangeRate APIs.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
