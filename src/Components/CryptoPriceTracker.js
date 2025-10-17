import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, TrendingDown, Loader2 } from 'lucide-react';

export default function CryptoPriceTracker() {
  const [showLanding, setShowLanding] = useState(true);
  const [cryptoData, setCryptoData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(20);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLanding(false);
      fetchCryptoData();
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  const fetchCryptoData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false'
      );
      
      if (!response.ok) throw new Error('Failed to fetch data');
      
      const data = await response.json();
      setCryptoData(data);
      setFilteredData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredData(cryptoData);
    } else {
      const filtered = cryptoData.filter(
        coin =>
          coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredData(filtered);
    }
    setCurrentPage(1); // Reset to first page when searching
  }, [searchQuery, cryptoData]);

  const formatPrice = (price) => {
    if (price < 1) return `$${price.toFixed(6)}`;
    if (price < 100) return `$${price.toFixed(4)}`;
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatMarketCap = (cap) => {
    if (cap >= 1e12) return `${(cap / 1e12).toFixed(2)}T`;
    if (cap >= 1e9) return `${(cap / 1e9).toFixed(2)}B`;
    if (cap >= 1e6) return `${(cap / 1e6).toFixed(2)}M`;
    return `${cap.toLocaleString()}`;
  };

  // Pagination calculations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  if (showLanding) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 flex items-center justify-center overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.1),transparent_50%)]"></div>
        
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-purple-500/10 animate-pulse"
              style={{
                width: Math.random() * 300 + 50 + 'px',
                height: Math.random() * 300 + 50 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animationDelay: Math.random() * 2 + 's',
                animationDuration: Math.random() * 3 + 2 + 's',
              }}
            ></div>
          ))}
        </div>

        <div className="relative z-10 text-center px-6">
          <div className="mb-8 animate-bounce">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl shadow-purple-500/50">
              <TrendingUp className="w-12 h-12 text-white" />
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
            CryptoTracker
          </h1>
          
          <p className="text-xl md:text-2xl text-purple-300 font-light tracking-wide">
            Real-time cryptocurrency market data
          </p>
          
          <div className="mt-12 flex justify-center gap-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"
                style={{ animationDelay: i * 0.2 + 's' }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(147,51,234,0.05),transparent_50%)]"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-12 animate-fade-in">
       <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight md:leading-[1.85] bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
  Live Cryptocurrency Prices
</h1>

          <p className="text-slate-400 text-lg">Professional market data updated in real-time</p>
        </div>

        <div className="max-w-7xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search cryptocurrencies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-800 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all backdrop-blur-sm"
              />
            </div>
            <button
              onClick={fetchCryptoData}
              disabled={loading}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/30 whitespace-nowrap"
            >
              {loading ? 'Refreshing...' : 'Refresh Data'}
            </button>
          </div>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-purple-500 animate-spin mb-4" />
            <p className="text-slate-400">Loading cryptocurrency data...</p>
          </div>
        )}

        {error && (
          <div className="max-w-7xl mx-auto">
            <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-6 text-center">
              <p className="text-red-400 mb-4">Error: {error}</p>
              <button
                onClick={fetchCryptoData}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {!loading && !error && (
          <div className="max-w-7xl mx-auto">
            <div className="bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-900/50 border-b border-slate-800">
                      <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-slate-400">#</th>
                      <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-slate-400">Coin</th>
                      <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-slate-400">Symbol</th>
                      <th className="px-4 md:px-6 py-4 text-right text-xs md:text-sm font-semibold text-slate-400">Price</th>
                      <th className="px-4 md:px-6 py-4 text-right text-xs md:text-sm font-semibold text-slate-400">24h Change</th>
                      <th className="px-4 md:px-6 py-4 text-right text-xs md:text-sm font-semibold text-slate-400">Market Cap</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentItems.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                          No cryptocurrencies found matching "{searchQuery}"
                        </td>
                      </tr>
                    ) : (
                      currentItems.map((coin, index) => (
                        <tr
                          key={coin.id}
                          className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                        >
                          <td className="px-4 md:px-6 py-4 text-slate-400 text-sm md:text-base">{coin.market_cap_rank}</td>
                          <td className="px-4 md:px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                              <span className="text-white font-medium text-sm md:text-base">{coin.name}</span>
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-4">
                            <span className="text-slate-400 uppercase text-xs md:text-sm font-semibold">{coin.symbol}</span>
                          </td>
                          <td className="px-4 md:px-6 py-4 text-right text-white font-semibold text-sm md:text-base">
                            {formatPrice(coin.current_price)}
                          </td>
                          <td className="px-4 md:px-6 py-4 text-right">
                            <div className={`flex items-center justify-end gap-1 font-semibold text-sm md:text-base ${
                              coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'
                            }`}>
                              {coin.price_change_percentage_24h >= 0 ? (
                                <TrendingUp className="w-4 h-4" />
                              ) : (
                                <TrendingDown className="w-4 h-4" />
                              )}
                              <span>{Math.abs(coin.price_change_percentage_24h).toFixed(2)}%</span>
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-4 text-right text-slate-300 text-sm md:text-base">
                            {formatMarketCap(coin.market_cap)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            {filteredData.length > 0 && totalPages > 1 && (
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-slate-400 text-sm">
                  Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredData.length)} of {filteredData.length} cryptocurrencies
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-4 py-2 bg-slate-800/50 text-white rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Previous
                  </button>
                  
                  <div className="flex gap-2">
                    {getPageNumbers().map((page, index) => (
                      page === '...' ? (
                        <span key={`ellipsis-${index}`} className="px-3 py-2 text-slate-500">...</span>
                      ) : (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`px-4 py-2 rounded-lg transition-all ${
                            currentPage === page
                              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30'
                              : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {page}
                        </button>
                      )
                    ))}
                  </div>
                  
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 bg-slate-800/50 text-white rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}