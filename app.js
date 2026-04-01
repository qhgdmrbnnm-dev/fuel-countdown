import React, { useState, useEffect } from 'react';

export default function FuelCountdown() {
  const [countries, setCountries] = useState([]);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleDateString());

  const fuelData = [
    { name: 'China', reserves: 3.2, production: 5.33, region: 'Asia', price: 10.5, currency: 'CNY', verified: '2026-03' },
    { name: 'Australia', reserves: 0.2, production: 0.37, region: 'Oceania', price: 3.00, currency: 'AUD', verified: '2026-04' },
    { name: 'Italy', reserves: 0.06, production: 0.08, region: 'Europe', price: 2.02, currency: 'EUR', verified: '2026-03' },
    { name: 'Spain', reserves: 0.15, production: 0.01, region: 'Europe', price: 1.88, currency: 'EUR', verified: '2026-03' },
    { name: 'Denmark', reserves: 0.3, production: 0.04, region: 'Europe', price: 2.08, currency: 'EUR', verified: '2026-03' },
    { name: 'UK', reserves: 2.9, production: 0.58, region: 'Europe', price: 1.58, currency: 'GBP', verified: '2026-03' },
    { name: 'Indonesia', reserves: 2.5, production: 0.71, region: 'Asia', price: 21800, currency: 'IDR', verified: '2026-03' },
    { name: 'Mexico', reserves: 7.5, production: 1.65, region: 'Americas', price: 28.5, currency: 'MXN', verified: '2026-03' },
    { name: 'Brazil', reserves: 13.0, production: 4.28, region: 'Americas', price: 8.95, currency: 'BRL', verified: '2026-03' },
    { name: 'Canada', reserves: 27.0, production: 5.33, region: 'Americas', price: 1.88, currency: 'CAD', verified: '2026-03' },
    { name: 'USA', reserves: 48.0, production: 13.28, region: 'Americas', price: 1.35, currency: 'USD', verified: '2026-04' },
    { name: 'Angola', reserves: 8.0, production: 1.14, region: 'Africa', price: 936, currency: 'AOA', verified: '2026-03' },
    { name: 'Nigeria', reserves: 37.0, production: 1.48, region: 'Africa', price: 748, currency: 'NGN', verified: '2026-03' },
    { name: 'Libya', reserves: 48.0, production: 0.42, region: 'Africa', price: 5.85, currency: 'LYD', verified: '2026-03' },
    { name: 'Ecuador', reserves: 8.3, production: 0.28, region: 'Americas', price: 1.50, currency: 'USD', verified: '2026-03' },
    { name: 'Malaysia', reserves: 2.4, production: 0.61, region: 'Asia', price: 6.20, currency: 'MYR', verified: '2026-03' },
    { name: 'Russia', reserves: 80.0, production: 10.2, region: 'Europe/Asia', price: 105, currency: 'RUB', verified: '2026-03' },
    { name: 'Norway', reserves: 8.5, production: 0.74, region: 'Europe', price: 28.5, currency: 'NOK', verified: '2026-03' },
    { name: 'Kuwait', reserves: 101.0, production: 2.65, region: 'Middle East', price: 0.325, currency: 'KWD', verified: '2026-03' },
    { name: 'Iraq', reserves: 145.0, production: 4.28, region: 'Middle East', price: 1375, currency: 'IQD', verified: '2026-03' },
    { name: 'Iran', reserves: 156.0, production: 3.7, region: 'Middle East', price: 17500, currency: 'IRR', verified: '2026-03' },
    { name: 'UAE', reserves: 98.0, production: 3.17, region: 'Middle East', price: 5.32, currency: 'AED', verified: '2026-03' },
    { name: 'Saudi Arabia', reserves: 268.0, production: 10.4, region: 'Middle East', price: 3.08, currency: 'SAR', verified: '2026-03' },
    { name: 'Venezuela', reserves: 303.8, production: 0.78, region: 'Americas', price: 0.05, currency: 'VES', verified: '2026-03' },
  ];

  useEffect(() => {
    const calculated = fuelData.map(country => ({
      ...country,
      daysRemaining: country.production > 0 
        ? Math.round((country.reserves * 1000) / (country.production * 365)) 
        : 99999
    })).sort((a, b) => a.daysRemaining - b.daysRemaining);
    
    setCountries(calculated);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsElapsed(s => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getBarColor = (daysRemaining) => {
    if (daysRemaining < 5) return 'from-red-600 to-red-500';
    if (daysRemaining < 30) return 'from-red-500 to-red-400';
    if (daysRemaining < 100) return 'from-yellow-600 to-yellow-500';
    if (daysRemaining < 500) return 'from-orange-600 to-orange-500';
    return 'from-green-600 to-green-500';
  };

  const maxDays = Math.max(...countries.map(c => c.daysRemaining).filter(d => d < 99999));

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8 overflow-hidden">
      <style>{`
        @keyframes critical-flash {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .critical-flash {
          animation: critical-flash 0.5s infinite;
        }
      `}</style>
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-black mb-2 md:mb-4 bg-gradient-to-r from-red-500 via-yellow-500 to-red-500 bg-clip-text text-transparent animate-pulse">
            GLOBAL FUEL RESERVES COUNTDOWN
          </h1>
          <p className="text-sm md:text-xl text-gray-400 mb-1">Days of vehicle fuel remaining</p>
          <p className="text-xs text-gray-500">Data: OPEC 2024 & EIA 2024 | Updated: {lastUpdated}</p>
        </div>

        <div className="mb-6 grid grid-cols-2 md:grid-cols-2 gap-2 text-xs md:text-sm">
          <div className="bg-red-950 rounded p-2 md:p-3 border-2 border-red-600">
            <div className="font-bold text-red-300">🔴 FUCKED</div>
            <div className="text-red-400">&lt;5 days</div>
          </div>
          <div className="bg-red-900 rounded p-2 md:p-3 border-2 border-red-500">
            <div className="font-bold text-red-200">🔴 STOCKPILE</div>
            <div className="text-red-300">5-10 days</div>
          </div>
          <div className="bg-yellow-900 rounded p-2 md:p-3 border-2 border-yellow-500">
            <div className="font-bold text-yellow-300">🟡 PREPARE</div>
            <div className="text-yellow-300">10-30 days</div>
          </div>
          <div className="bg-green-900 rounded p-2 md:p-3 border-2 border-green-500">
            <div className="font-bold text-green-300">🟢 ARM UP</div>
            <div className="text-green-300">30+ days</div>
          </div>
        </div>

        <div className="grid gap-3 md:gap-4">
          {countries.map((country, idx) => {
            const displayDays = Math.max(0, country.daysRemaining - Math.floor(secondsElapsed / 86400));
            const percentage = country.daysRemaining < 99999 
              ? (country.daysRemaining / maxDays) * 100 
              : 100;
            const depletionPercentage = Math.min((secondsElapsed / (country.daysRemaining * 86400)) * 100, 100);
            
            return (
              <div key={country.name} className={`group ${displayDays < 5 ? 'critical-flash' : ''}`}>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-bold text-red-400">#{idx + 1}</span>
                      <h3 className="text-lg font-bold">{country.name}</h3>
                      <span className="text-xs text-gray-500 bg-slate-800 px-2 py-0.5 rounded">{country.region}</span>
                    </div>
                    <div className="text-xs text-gray-600 flex justify-between">
                      <span>{country.reserves.toFixed(1)}B bbl | {country.production.toFixed(2)} mb/d | <span className="font-semibold text-green-400">{country.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} {country.currency}/L</span></span>
                      <span className="text-gray-700">verified: {country.verified}</span>
                    </div>
                  </div>
                  <span className={`text-3xl font-black whitespace-nowrap ${displayDays < 5 ? 'text-red-600 animate-pulse' : displayDays < 30 ? 'text-red-400 animate-pulse' : 'text-yellow-300'}`}>
                    {displayDays === 99999 ? '∞' : `${displayDays}d`}
                  </span>
                </div>

                <div className="relative h-16 bg-slate-900 rounded-lg overflow-hidden border-2 border-slate-700 shadow-2xl">
                  {displayDays < 99999 && (
                    <>
                      <div 
                        className={`absolute inset-0 bg-gradient-to-r ${getBarColor(country.daysRemaining)} blur-2xl opacity-30`}
                        style={{ width: `${Math.max(0, percentage - depletionPercentage)}%` }}
                      ></div>

                      <div 
                        className={`h-full bg-gradient-to-r ${getBarColor(country.daysRemaining)} transition-all duration-500 ease-linear relative z-10 shadow-lg`}
                        style={{ width: `${Math.max(0, percentage - depletionPercentage)}%` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-30"></div>
                      </div>
                      
                      <div 
                        className="absolute top-0 left-0 h-full bg-slate-700 opacity-40 z-5"
                        style={{ width: `${Math.min(depletionPercentage, percentage)}%` }}
                      ></div>

                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-pulse z-20"></div>

                      <div 
                        className="absolute top-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-60 z-20"
                        style={{ width: `${Math.max(0, percentage - depletionPercentage)}%` }}
                      ></div>
                    </>
                  )}
                  {displayDays === 99999 && (
                    <div className="h-full bg-gradient-to-r from-green-600 to-green-500 flex items-center justify-center text-sm font-bold shadow-lg">
                      No significant reserves tracked
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 md:mt-16 text-center text-gray-600 text-xs md:text-sm border-t border-slate-800 pt-4 md:pt-8">
          <p className="text-xs">📊 Data: OPEC Annual Statistical Bulletin 2024 & U.S. EIA</p>
          <p className="text-xs mt-1 text-gray-700">⚠️ Snapshot data. Reserves updated annually. Production from 2024.</p>
        </div>
      </div>
    </div>
  );
}
