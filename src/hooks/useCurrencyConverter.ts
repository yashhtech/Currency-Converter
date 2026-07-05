import { useState, useEffect, useCallback, useRef } from "react";
import { toast } from "sonner";
import {
  fetchCountriesMetadata,
  fetchExchangeRates,
  mergeMissingCurrencies,
} from "../services/api";
import type { CurrencyOption } from "../services/api";

export interface RecentConversion {
  id: string;
  fromCode: string;
  fromCountryName: string;
  fromFlagUrl: string;
  toCode: string;
  toCountryName: string;
  toFlagUrl: string;
  amount: number;
  result: number;
  rate: number;
  timestamp: string;
}

const RECENT_CONVERSIONS_KEY = "currency_converter_recents";
const CACHE_EXPIRY_MS = 5 * 60 * 1000; // 5 minutes cache

export function useCurrencyConverter() {
  // Primary States
  const [amount, setAmount] = useState<string>("100");
  const [fromCurrency, setFromCurrency] = useState<CurrencyOption | null>(null);
  const [toCurrency, setToCurrency] = useState<CurrencyOption | null>(null);
  const [countries, setCountries] = useState<CurrencyOption[]>([]);
  const [rates, setRates] = useState<Record<string, number>>({});
  const [lastUpdated, setLastUpdated] = useState<string>("");
  
  // Loading & Error States
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRatesLoading, setIsRatesLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  // Cache to avoid refetching rates for the same base currency in a short time
  const ratesCache = useRef<Record<string, { rates: Record<string, number>; timestamp: number; lastUpdatedUtc: string }>>({});

  // Recent Conversions History State
  const [recentConversions, setRecentConversions] = useState<RecentConversion[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_CONVERSIONS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save recent conversions to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(RECENT_CONVERSIONS_KEY, JSON.stringify(recentConversions));
    } catch (e) {
      console.error("Failed to save recents to localStorage", e);
    }
  }, [recentConversions]);

  // Initial Load: Fetch Countries metadata
  useEffect(() => {
    let active = true;
    async function initData() {
      setIsLoading(true);
      setError(null);
      try {
        const countriesList = await fetchCountriesMetadata();
        if (!active) return;
        
        // Find default currencies: USD and INR or EUR
        const defaultFrom = countriesList.find(c => c.currencyCode === "USD") || countriesList[0];
        const defaultTo = countriesList.find(c => c.currencyCode === "INR") || countriesList.find(c => c.currencyCode === "EUR") || countriesList[1];
        
        setCountries(countriesList);
        setFromCurrency(defaultFrom);
        setToCurrency(defaultTo);
      } catch (err: any) {
        if (!active) return;
        setError(err.message || "Failed to load currency options");
        toast.error("Failed to load currency metadata. Using offline fallback.");
      } finally {
        if (active) setIsLoading(false);
      }
    }

    initData();
    return () => {
      active = false;
    };
  }, []);

  // Fetch Exchange Rates when fromCurrency changes
  const loadRates = useCallback(async (baseCode: string, forceRefresh = false) => {
    setIsRatesLoading(true);
    try {
      const now = Date.now();
      const cached = ratesCache.current[baseCode];
      
      if (!forceRefresh && cached && (now - cached.timestamp < CACHE_EXPIRY_MS)) {
        setRates(cached.rates);
        setLastUpdated(cached.lastUpdatedUtc);
        setIsRatesLoading(false);
        return cached.rates;
      }
      
      const response = await fetchExchangeRates(baseCode);
      const fetchedRates = response.rates;
      
      // Update cache
      ratesCache.current[baseCode] = {
        rates: fetchedRates,
        timestamp: now,
        lastUpdatedUtc: response.time_last_update_utc
      };
      
      setRates(fetchedRates);
      setLastUpdated(response.time_last_update_utc);
      
      // Update options dynamically if new currencies exist in rates
      setCountries(prev => mergeMissingCurrencies(fetchedRates, prev));
      
      return fetchedRates;
    } catch (err: any) {
      toast.error(`Could not fetch live rates for ${baseCode}. Rates may be stale.`);
      // If we have cached rates, reuse them even if expired
      if (ratesCache.current[baseCode]) {
        setRates(ratesCache.current[baseCode].rates);
        setLastUpdated(ratesCache.current[baseCode].lastUpdatedUtc);
        return ratesCache.current[baseCode].rates;
      }
      throw err;
    } finally {
      setIsRatesLoading(false);
    }
  }, []);

  // Sync rates when fromCurrency updates
  useEffect(() => {
    if (!fromCurrency) return;
    loadRates(fromCurrency.currencyCode);
  }, [fromCurrency, loadRates]);

  // Convert Function (Instant Calculation)
  const getConvertedAmount = useCallback((): number => {
    if (!amount || isNaN(Number(amount)) || !toCurrency || !rates) return 0;
    const rate = rates[toCurrency.currencyCode];
    if (!rate) return 0;
    return Number(amount) * rate;
  }, [amount, toCurrency, rates]);

  const currentRate = fromCurrency && toCurrency && rates ? rates[toCurrency.currencyCode] || 0 : 0;

  // Swap Currencies
  const swapCurrencies = useCallback(() => {
    if (!fromCurrency || !toCurrency) return;
    const prevFrom = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(prevFrom);
    toast.success(`Swapped ${toCurrency.currencyCode} and ${prevFrom.currencyCode}`);
  }, [fromCurrency, toCurrency]);

  // Manual Trigger to Refresh Rates
  const handleRefresh = useCallback(async () => {
    if (!fromCurrency) return;
    try {
      await loadRates(fromCurrency.currencyCode, true);
      toast.success("Exchange rates updated successfully.");
    } catch {
      toast.error("Failed to update rates. Check your internet connection.");
    }
  }, [fromCurrency, loadRates]);

  // Save current conversion to history list
  const saveConversionToHistory = useCallback(() => {
    if (!fromCurrency || !toCurrency || !amount || isNaN(Number(amount)) || currentRate === 0) return;
    
    const numericAmount = Number(amount);
    const converted = numericAmount * currentRate;

    const newConversion: RecentConversion = {
      id: Math.random().toString(36).substring(2, 9),
      fromCode: fromCurrency.currencyCode,
      fromCountryName: fromCurrency.primaryCountryName,
      fromFlagUrl: fromCurrency.primaryFlagUrl,
      toCode: toCurrency.currencyCode,
      toCountryName: toCurrency.primaryCountryName,
      toFlagUrl: toCurrency.primaryFlagUrl,
      amount: numericAmount,
      result: converted,
      rate: currentRate,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setRecentConversions(prev => {
      const filtered = prev.filter(
        c => !(c.fromCode === newConversion.fromCode && 
               c.toCode === newConversion.toCode && 
               c.amount === newConversion.amount)
      );
      return [newConversion, ...filtered].slice(0, 8);
    });
  }, [fromCurrency, toCurrency, amount, currentRate]);

  // Save conversion in history after 1.5 seconds
  useEffect(() => {
    if (isLoading || isRatesLoading || !amount || Number(amount) <= 0) return;
    
    const handler = setTimeout(() => {
      saveConversionToHistory();
    }, 1500);

    return () => clearTimeout(handler);
  }, [amount, fromCurrency, toCurrency, currentRate, saveConversionToHistory, isLoading, isRatesLoading]);

  // Quick Select standard conversions
  const selectPair = useCallback((fromId: string, toId: string) => {
    const fromOpt = countries.find(c => c.currencyCode === fromId);
    const toOpt = countries.find(c => c.currencyCode === toId);
    if (fromOpt && toOpt) {
      setFromCurrency(fromOpt);
      setToCurrency(toOpt);
      toast.success(`Selected ${fromOpt.currencyCode} to ${toOpt.currencyCode}`);
    }
  }, [countries]);

  // Clear recent conversions
  const clearHistory = useCallback(() => {
    setRecentConversions([]);
    toast.success("Conversion history cleared");
  }, []);

  return {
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
    error,
    lastUpdated,
    convertedAmount: getConvertedAmount(),
    currentRate,
    swapCurrencies,
    handleRefresh,
    recentConversions,
    clearHistory,
    selectPair,
  };
}
