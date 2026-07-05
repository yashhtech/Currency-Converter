// Currency and Country Types

export interface APICurrency {
  code: string;
  name: string;
  symbol: string;
}

export interface APICountry {
  name: string;
  alpha2Code: string;
  alpha3Code: string;
  flags: {
    png: string;
    svg: string;
  };
  currencies?: APICurrency[];
}

export interface CountryInfo {
  name: string;
  code: string;
  flagUrl: string;
}

export interface CurrencyOption {
  id: string; // The currency code (e.g. "USD")
  currencyCode: string;
  currencyName: string;
  currencySymbol: string;
  countries: CountryInfo[];
  primaryFlagUrl: string;
  primaryCountryName: string;
}

export interface ExchangeRatesResponse {
  result: string;
  provider: string;
  time_last_update_unix: number;
  time_last_update_utc: string;
  base_code: string;
  rates: Record<string, number>;
}

// Map common currency codes to their primary country for rendering the primary flag/name
const PRIMARY_COUNTRY_MAPPING: Record<string, { code: string; name: string }> = {
  USD: { code: "US", name: "United States" },
  EUR: { code: "EU", name: "European Union" },
  GBP: { code: "GB", name: "United Kingdom" },
  INR: { code: "IN", name: "India" },
  JPY: { code: "JP", name: "Japan" },
  AUD: { code: "AU", name: "Australia" },
  CAD: { code: "CA", name: "Canada" },
  CHF: { code: "CH", name: "Switzerland" },
  CNY: { code: "CN", name: "China" },
  NZD: { code: "NZ", name: "New Zealand" },
  HKD: { code: "HK", name: "Hong Kong" },
  SGD: { code: "SG", name: "Singapore" },
  KRW: { code: "KR", name: "South Korea" },
  ZAR: { code: "ZA", name: "South Africa" },
  RUB: { code: "RU", name: "Russia" },
  BRL: { code: "BR", name: "Brazil" },
  MXN: { code: "MX", name: "Mexico" },
  TRY: { code: "TR", name: "Turkey" },
  AED: { code: "AE", name: "United Arab Emirates" },
  SAR: { code: "SA", name: "Saudi Arabia" },
  SEK: { code: "SE", name: "Sweden" },
  NOK: { code: "NO", name: "Norway" },
  DKK: { code: "DK", name: "Denmark" },
  MYR: { code: "MY", name: "Malaysia" },
  THB: { code: "TH", name: "Thailand" },
  IDR: { code: "ID", name: "Indonesia" },
  ILS: { code: "IL", name: "Israel" },
  PHP: { code: "PH", name: "Philippines" },
  TWD: { code: "TW", name: "Taiwan" },
  DKK_DK: { code: "DK", name: "Denmark" }
};

// Curated high-quality static fallback to ensure app remains operational 
// even if external API endpoints are down, rate-limited, or blocked by CORS.
export const STATIC_FALLBACK_COUNTRIES: CurrencyOption[] = [
  {
    id: "USD",
    currencyCode: "USD",
    currencyName: "United States Dollar",
    currencySymbol: "$",
    primaryFlagUrl: "https://flagcdn.com/w80/us.png",
    primaryCountryName: "United States",
    countries: [
      { name: "United States", code: "US", flagUrl: "https://flagcdn.com/w80/us.png" },
      { name: "Ecuador", code: "EC", flagUrl: "https://flagcdn.com/w80/ec.png" },
      { name: "El Salvador", code: "SV", flagUrl: "https://flagcdn.com/w80/sv.png" },
      { name: "Panama", code: "PA", flagUrl: "https://flagcdn.com/w80/pa.png" },
      { name: "Zimbabwe", code: "ZW", flagUrl: "https://flagcdn.com/w80/zw.png" }
    ]
  },
  {
    id: "EUR",
    currencyCode: "EUR",
    currencyName: "Euro",
    currencySymbol: "€",
    primaryFlagUrl: "https://flagcdn.com/w80/eu.png",
    primaryCountryName: "Eurozone",
    countries: [
      { name: "Austria", code: "AT", flagUrl: "https://flagcdn.com/w80/at.png" },
      { name: "Belgium", code: "BE", flagUrl: "https://flagcdn.com/w80/be.png" },
      { name: "Finland", code: "FI", flagUrl: "https://flagcdn.com/w80/fi.png" },
      { name: "France", code: "FR", flagUrl: "https://flagcdn.com/w80/fr.png" },
      { name: "Germany", code: "DE", flagUrl: "https://flagcdn.com/w80/de.png" },
      { name: "Greece", code: "GR", flagUrl: "https://flagcdn.com/w80/gr.png" },
      { name: "Ireland", code: "IE", flagUrl: "https://flagcdn.com/w80/ie.png" },
      { name: "Italy", code: "IT", flagUrl: "https://flagcdn.com/w80/it.png" },
      { name: "Netherlands", code: "NL", flagUrl: "https://flagcdn.com/w80/nl.png" },
      { name: "Portugal", code: "PT", flagUrl: "https://flagcdn.com/w80/pt.png" },
      { name: "Spain", code: "ES", flagUrl: "https://flagcdn.com/w80/es.png" }
    ]
  },
  {
    id: "GBP",
    currencyCode: "GBP",
    currencyName: "British Pound",
    currencySymbol: "£",
    primaryFlagUrl: "https://flagcdn.com/w80/gb.png",
    primaryCountryName: "United Kingdom",
    countries: [
      { name: "United Kingdom", code: "GB", flagUrl: "https://flagcdn.com/w80/gb.png" },
      { name: "Guernsey", code: "GG", flagUrl: "https://flagcdn.com/w80/gg.png" },
      { name: "Jersey", code: "JE", flagUrl: "https://flagcdn.com/w80/je.png" },
      { name: "Isle of Man", code: "IM", flagUrl: "https://flagcdn.com/w80/im.png" }
    ]
  },
  {
    id: "INR",
    currencyCode: "INR",
    currencyName: "Indian Rupee",
    currencySymbol: "₹",
    primaryFlagUrl: "https://flagcdn.com/w80/in.png",
    primaryCountryName: "India",
    countries: [
      { name: "India", code: "IN", flagUrl: "https://flagcdn.com/w80/in.png" },
      { name: "Bhutan", code: "BT", flagUrl: "https://flagcdn.com/w80/bt.png" }
    ]
  },
  {
    id: "JPY",
    currencyCode: "JPY",
    currencyName: "Japanese Yen",
    currencySymbol: "¥",
    primaryFlagUrl: "https://flagcdn.com/w80/jp.png",
    primaryCountryName: "Japan",
    countries: [
      { name: "Japan", code: "JP", flagUrl: "https://flagcdn.com/w80/jp.png" }
    ]
  },
  {
    id: "CAD",
    currencyCode: "CAD",
    currencyName: "Canadian Dollar",
    currencySymbol: "CA$",
    primaryFlagUrl: "https://flagcdn.com/w80/ca.png",
    primaryCountryName: "Canada",
    countries: [
      { name: "Canada", code: "CA", flagUrl: "https://flagcdn.com/w80/ca.png" }
    ]
  },
  {
    id: "AUD",
    currencyCode: "AUD",
    currencyName: "Australian Dollar",
    currencySymbol: "A$",
    primaryFlagUrl: "https://flagcdn.com/w80/au.png",
    primaryCountryName: "Australia",
    countries: [
      { name: "Australia", code: "AU", flagUrl: "https://flagcdn.com/w80/au.png" },
      { name: "Kiribati", code: "KI", flagUrl: "https://flagcdn.com/w80/ki.png" },
      { name: "Nauru", code: "NR", flagUrl: "https://flagcdn.com/w80/nr.png" },
      { name: "Tuvalu", code: "TV", flagUrl: "https://flagcdn.com/w80/tv.png" }
    ]
  },
  {
    id: "CHF",
    currencyCode: "CHF",
    currencyName: "Swiss Franc",
    currencySymbol: "CHF",
    primaryFlagUrl: "https://flagcdn.com/w80/ch.png",
    primaryCountryName: "Switzerland",
    countries: [
      { name: "Switzerland", code: "CH", flagUrl: "https://flagcdn.com/w80/ch.png" },
      { name: "Liechtenstein", code: "LI", flagUrl: "https://flagcdn.com/w80/li.png" }
    ]
  },
  {
    id: "CNY",
    currencyCode: "CNY",
    currencyName: "Chinese Yuan",
    currencySymbol: "¥",
    primaryFlagUrl: "https://flagcdn.com/w80/cn.png",
    primaryCountryName: "China",
    countries: [
      { name: "China", code: "CN", flagUrl: "https://flagcdn.com/w80/cn.png" }
    ]
  },
  {
    id: "SGD",
    currencyCode: "SGD",
    currencyName: "Singapore Dollar",
    currencySymbol: "S$",
    primaryFlagUrl: "https://flagcdn.com/w80/sg.png",
    primaryCountryName: "Singapore",
    countries: [
      { name: "Singapore", code: "SG", flagUrl: "https://flagcdn.com/w80/sg.png" },
      { name: "Brunei", code: "BN", flagUrl: "https://flagcdn.com/w80/bn.png" }
    ]
  }
];

const COUNTRIES_API_URL = "https://countries.dev/countries";
const EXCHANGE_RATE_BASE_URL = "https://open.er-api.com/v6/latest";

/**
 * Fetch country and currency metadata, grouping countries by currency code.
 */
export async function fetchCountriesMetadata(): Promise<CurrencyOption[]> {
  try {
    const response = await fetch(COUNTRIES_API_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch country metadata: ${response.statusText}`);
    }

    const data: APICountry[] = await response.json();
    
    if (!Array.isArray(data)) {
      throw new Error("Invalid country metadata structure received");
    }

    const currencyMap = new Map<string, CurrencyOption>();

    data.forEach((country) => {
      // Defensive checks
      if (!country.alpha2Code || !country.currencies || !Array.isArray(country.currencies)) {
        return;
      }

      country.currencies.forEach((currency) => {
        if (!currency.code) return;
        const currencyCode = currency.code.toUpperCase();
        
        const countryCode = country.alpha2Code.toUpperCase();
        const flagUrl = `https://flagcdn.com/w80/${countryCode.toLowerCase()}.png`;

        const countryInfo: CountryInfo = {
          name: country.name || countryCode,
          code: countryCode,
          flagUrl: flagUrl,
        };

        if (currencyMap.has(currencyCode)) {
          const existing = currencyMap.get(currencyCode)!;
          // Add country if it doesn't already exist in the list
          if (!existing.countries.some(c => c.code === countryCode)) {
            existing.countries.push(countryInfo);
          }
        } else {
          currencyMap.set(currencyCode, {
            id: currencyCode,
            currencyCode: currencyCode,
            currencyName: currency.name || currencyCode,
            currencySymbol: currency.symbol || currencyCode,
            countries: [countryInfo],
            primaryFlagUrl: flagUrl, // Temporary default, updated below
            primaryCountryName: country.name || countryCode, // Temporary default
          });
        }
      });
    });

    // Post-process to establish the correct primary flag and sort the country lists
    currencyMap.forEach((option, code) => {
      // Sort countries alphabetically
      option.countries.sort((a, b) => a.name.localeCompare(b.name));

      // Resolve primary flag and country name using our mapping
      const mapping = PRIMARY_COUNTRY_MAPPING[code];
      if (mapping) {
        const foundPrimaryCountry = option.countries.find(c => c.code === mapping.code);
        if (foundPrimaryCountry) {
          option.primaryFlagUrl = foundPrimaryCountry.flagUrl;
          option.primaryCountryName = foundPrimaryCountry.name;
        } else {
          // If mapping is not inside option.countries, we fetch it directly
          option.primaryFlagUrl = `https://flagcdn.com/w80/${mapping.code.toLowerCase()}.png`;
          option.primaryCountryName = mapping.name;
        }
      } else {
        // Fallback: pick the first country in the sorted list
        const firstCountry = option.countries[0];
        if (firstCountry) {
          option.primaryFlagUrl = firstCountry.flagUrl;
          option.primaryCountryName = firstCountry.name;
        }
      }
    });

    const finalOptions = Array.from(currencyMap.values());
    
    // Sort options alphabetically by Currency Code
    finalOptions.sort((a, b) => a.currencyCode.localeCompare(b.currencyCode));
    
    return finalOptions.length > 0 ? finalOptions : STATIC_FALLBACK_COUNTRIES;
  } catch (error) {
    console.warn("Error fetching country metadata, falling back to static metadata:", error);
    return STATIC_FALLBACK_COUNTRIES;
  }
}

/**
 * Fetch real-time exchange rates for a given base currency.
 * @param baseCurrency Currency code (e.g. "USD")
 */
export async function fetchExchangeRates(baseCurrency: string): Promise<ExchangeRatesResponse> {
  const url = `${EXCHANGE_RATE_BASE_URL}/${baseCurrency.toUpperCase()}`;
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch exchange rates for ${baseCurrency}: ${response.statusText}`);
  }
  
  const data: ExchangeRatesResponse = await response.json();
  
  if (data.result !== "success" || !data.rates) {
    throw new Error(`Exchange rate provider returned failure state for base ${baseCurrency}`);
  }
  
  return data;
}

/**
 * Utility to extract all unique currency codes from the ExchangeRate API rates
 * and build fallback metadata options for any currency code that does not have 
 * country mapping in the countries list.
 */
export function mergeMissingCurrencies(
  rates: Record<string, number>,
  mappedOptions: CurrencyOption[]
): CurrencyOption[] {
  const existingCodes = new Set(mappedOptions.map((o) => o.currencyCode));
  const mergedOptions = [...mappedOptions];

  // Currencies list that we have names & symbols for (common ones)
  const currencyInfoMap: Record<string, { name: string; symbol: string; countryCode: string; countryName: string }> = {
    BTC: { name: "Bitcoin", symbol: "₿", countryCode: "UN", countryName: "Digital Crypto" },
    ETH: { name: "Ethereum", symbol: "Ξ", countryCode: "UN", countryName: "Digital Crypto" },
    XAU: { name: "Gold (Ounce)", symbol: "oz", countryCode: "UN", countryName: "Precious Metals" },
    XAG: { name: "Silver (Ounce)", symbol: "oz", countryCode: "UN", countryName: "Precious Metals" },
    XDR: { name: "Special Drawing Rights", symbol: "SDR", countryCode: "EU", countryName: "IMF" },
  };

  Object.keys(rates).forEach((code) => {
    const upperCode = code.toUpperCase();
    if (!existingCodes.has(upperCode)) {
      // Create a fallback option
      const info = currencyInfoMap[upperCode] || {
        name: `${upperCode} Currency`,
        symbol: upperCode,
        countryCode: "UN",
        countryName: "Global Market",
      };

      const flagUrl = info.countryCode === "UN" 
        ? "https://flagcdn.com/w80/un.png" 
        : `https://flagcdn.com/w80/${info.countryCode.toLowerCase()}.png`;

      mergedOptions.push({
        id: upperCode,
        currencyCode: upperCode,
        currencyName: info.name,
        currencySymbol: info.symbol,
        primaryFlagUrl: flagUrl,
        primaryCountryName: info.countryName,
        countries: [
          { name: info.countryName, code: info.countryCode, flagUrl: flagUrl }
        ]
      });
    }
  });

  return mergedOptions.sort((a, b) => a.currencyCode.localeCompare(b.currencyCode));
}
