import { useState, useEffect, useRef, useMemo } from "react";
import { Search, ChevronDown, Check, Globe } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { CurrencyOption } from "../services/api";

interface CurrencySelectProps {
  options: CurrencyOption[];
  selected: CurrencyOption | null;
  onChange: (option: CurrencyOption) => void;
  label: string;
  disabled?: boolean;
}

export function CurrencySelect({
  options,
  selected,
  onChange,
  label,
  disabled = false,
}: CurrencySelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Check if screen is mobile to render bottom sheet vs dropdown
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Filter options based on search query
  const filteredOptions = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return options;
    return options.filter(
      (opt) =>
        opt.currencyCode.toLowerCase().includes(query) ||
        opt.currencyName.toLowerCase().includes(query) ||
        opt.countries.some((c) => c.name.toLowerCase().includes(query)) ||
        opt.countries.some((c) => c.code.toLowerCase().includes(query))
    );
  }, [options, searchQuery]);

  // Reset highlighted index when search results change
  useEffect(() => {
    setHighlightedIndex(0);
  }, [filteredOptions]);

  // Auto-focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Scroll active element into view
  useEffect(() => {
    if (isOpen && listRef.current) {
      const activeEl = listRef.current.children[highlightedIndex] as HTMLElement;
      if (activeEl) {
        activeEl.scrollIntoView({ block: "nearest" });
      }
    }
  }, [highlightedIndex, isOpen]);

  // Keyboard navigation handler
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === "Enter" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < filteredOptions.length - 1 ? prev + 1 : 0
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : filteredOptions.length - 1
        );
        break;
      case "Enter":
        e.preventDefault();
        if (filteredOptions[highlightedIndex]) {
          onChange(filteredOptions[highlightedIndex]);
          setIsOpen(false);
          setSearchQuery("");
        }
        break;
      case "Escape":
      case "Tab":
        setIsOpen(false);
        setSearchQuery("");
        break;
      default:
        break;
    }
  };

  const handleOptionClick = (option: CurrencyOption) => {
    onChange(option);
    setIsOpen(false);
    setSearchQuery("");
  };

  // Format a subtitle listing countries using this currency
  const getCountriesSummary = (option: CurrencyOption) => {
    const names = option.countries.map(c => c.name);
    if (names.length <= 3) {
      return `Used in: ${names.join(", ")}`;
    }
    return `Used in: ${names.slice(0, 3).join(", ")} + ${names.length - 3} more`;
  };

  return (
    <div className="relative w-full text-left" ref={containerRef}>
      <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
        {label}
      </label>
      
      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        className={`w-full flex items-center justify-between p-4 rounded-2xl glass-input cursor-pointer text-zinc-100 font-medium select-none
          ${disabled ? "opacity-50 cursor-not-allowed" : "hover:border-zinc-700 hover:bg-zinc-900/30"}
          ${isOpen ? "border-violet-500/50 shadow-[0_0_12px_rgba(139,92,246,0.15)]" : ""}
        `}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        {selected ? (
          <div className="flex items-center gap-3">
            <img
              src={selected.primaryFlagUrl}
              alt={`${selected.primaryCountryName} Flag`}
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
              className="w-8 h-5.5 object-cover rounded-sm shadow-md border border-white/10 shrink-0"
              loading="lazy"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-base font-bold tracking-wide text-zinc-150">
                {selected.currencyCode} <span className="text-violet-400 font-semibold">({selected.currencySymbol})</span>
              </span>
              <span className="text-[11px] text-zinc-450 truncate max-w-[130px] sm:max-w-[200px]">
                {selected.currencyName}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 text-zinc-500">
            <Globe className="w-5 h-5 animate-pulse" />
            <span className="text-sm">Select currency...</span>
          </div>
        )}
        
        <ChevronDown
          className={`w-5 h-5 text-zinc-500 transition-transform duration-300 ${isOpen ? "rotate-180 text-violet-400" : ""}`}
        />
      </button>

      {/* Dropdown / Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop for mobile */}
            {isMobile && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black z-45"
                onClick={() => setIsOpen(false)}
              />
            )}

            {/* Dropdown Container */}
            <motion.div
              initial={isMobile ? { y: "100%", opacity: 1 } : { y: 10, opacity: 0, scale: 0.96 }}
              animate={isMobile ? { y: 0, opacity: 1 } : { y: 4, opacity: 1, scale: 1 }}
              exit={isMobile ? { y: "100%", opacity: 1 } : { y: 10, opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className={`z-50 glass-dropdown overflow-hidden
                ${isMobile 
                  ? "fixed bottom-0 left-0 right-0 rounded-t-3xl max-h-[85vh] flex flex-col" 
                  : "absolute left-0 right-0 rounded-2xl max-h-[420px] flex flex-col"
                }
              `}
              style={isMobile ? { height: "75vh" } : undefined}
            >
              {/* Search Header */}
              <div className="p-4 border-b border-white/5 flex items-center gap-2">
                <Search className="w-5 h-5 text-zinc-500 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search currency, code, or country (e.g. Spain)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-zinc-100 text-sm outline-none border-none placeholder-zinc-500 py-1"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-xs text-zinc-500 hover:text-zinc-300 font-semibold px-1 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Options List */}
              <ul
                ref={listRef}
                className="overflow-y-auto divide-y divide-white/5 flex-1 py-1"
                role="listbox"
              >
                {filteredOptions.length > 0 ? (
                  filteredOptions.map((option, index) => {
                    const isSelected = selected?.id === option.id;
                    const isHighlighted = highlightedIndex === index;
                    return (
                      <li
                        key={option.id}
                        onClick={() => handleOptionClick(option)}
                        onMouseEnter={() => setHighlightedIndex(index)}
                        className={`flex items-center justify-between px-5 py-3.5 cursor-pointer select-none transition-colors duration-150
                          ${isSelected ? "bg-violet-950/20 text-violet-300" : "text-zinc-300"}
                          ${isHighlighted ? "bg-zinc-850/50 text-zinc-100" : ""}
                        `}
                        role="option"
                        aria-selected={isSelected}
                      >
                        <div className="flex items-center gap-3.5">
                          <img
                            src={option.primaryFlagUrl}
                            alt={`${option.primaryCountryName} Flag`}
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = "none";
                            }}
                            className="w-8 h-5.5 object-cover rounded-sm shadow-md border border-white/10 shrink-0"
                            loading="lazy"
                          />
                          <div className="flex flex-col leading-tight">
                            <span className="text-sm font-bold tracking-wide flex items-center gap-1.5">
                              {option.currencyCode}
                              <span className="text-violet-400 font-semibold text-xs">({option.currencySymbol})</span>
                              <span className="text-zinc-500 font-normal text-xs">• {option.currencyName}</span>
                            </span>
                            <span className="text-[10px] text-zinc-450 mt-0.5 truncate max-w-[240px] sm:max-w-[340px]">
                              {getCountriesSummary(option)}
                            </span>
                          </div>
                        </div>

                        {isSelected && (
                          <Check className="w-4.5 h-4.5 text-violet-400 shrink-0" />
                        )}
                      </li>
                    );
                  })
                ) : (
                  <div className="p-12 text-center text-sm text-zinc-500 flex flex-col items-center gap-2.5">
                    <Globe className="w-9 h-9 text-zinc-700 animate-pulse" />
                    <span>No matches found. Try searching by country name.</span>
                  </div>
                )}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
