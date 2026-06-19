import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function Filters({ activeFilter, onFilterChange, searchQuery, onSearchChange }) {
  const containerRef = useRef(null);
  const filterButtonsRef = useRef([]);

  const filters = [
    { id: 'all', label: 'All Desks', icon: '📋' },
    { id: 'window', label: 'Window Seat', icon: '🪟' },
    { id: 'meeting', label: 'Near Meeting Room', icon: '🤝' },
    { id: 'available', label: 'Available Only', icon: '✅' },
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );
  }, []);

  return (
    <div ref={containerRef} className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6 mb-8 border border-[#73C5B4]/20 transition-all duration-300">
      <div className="space-y-4">
        {/* Search Bar */}
        <div>
          <label className="block text-sm font-semibold text-[#2F7A6D] mb-2">Search Desk</label>
          <input
            type="text"
            placeholder="e.g., D001, D015..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/50 border border-[#73C5B4] focus:border-[#2F7A6D] focus:outline-none focus:ring-2 focus:ring-[#2F7A6D]/20 transition-all duration-200"
          />
        </div>

        {/* Filter Buttons */}
        <div>
          <label className="block text-sm font-semibold text-[#2F7A6D] mb-3">Filters</label>
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => onFilterChange(filter.id)}
                ref={(el) => {
                  if (el) filterButtonsRef.current[filter.id] = el;
                }}
                className={`
                  px-4 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105
                  flex items-center gap-2 backdrop-blur-sm border
                  ${activeFilter === filter.id
                    ? 'bg-gradient-to-r from-[#2F7A6D] to-[#1E5449] text-white shadow-lg border-[#2F7A6D]/30'
                    : 'bg-white/50 text-[#2F7A6D] hover:bg-white/70 border-[#73C5B4]/20 hover:border-[#73C5B4]/40'
                  }
                `}
              >
                <span>{filter.icon}</span>
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
