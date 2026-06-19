import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Desk from './Desk';

export default function FloorPlan({ desks, selectedDesk, onSelectDesk }) {
  const containerRef = useRef(null);
  const deskGridRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Entrance animation for container
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );

    // Staggered animation for desks
    const deskButtons = deskGridRef.current?.querySelectorAll('button');
    if (deskButtons) {
      gsap.fromTo(
        deskButtons,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: 'back.out',
          stagger: 0.05,
        }
      );
    }
  }, []);

  if (desks.length === 0) {
    return (
      <div ref={containerRef} className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 mb-8 border border-[#73C5B4]/20">
        <h2 className="text-2xl font-bold text-[#2F7A6D] mb-6">Office Floor Plan</h2>
        <div className="flex flex-col items-center justify-center py-16">
          <svg className="w-16 h-16 text-[#73C5B4] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <p className="text-[#2F7A6D] text-center text-lg font-medium">No desks match your filters</p>
          <p className="text-[#73C5B4] text-sm mt-2">Try adjusting your search criteria</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 mb-8 border border-[#73C5B4]/20 transition-all duration-300">
      <h2 className="text-2xl font-bold text-[#2F7A6D] mb-6">Office Floor Plan</h2>
      
      <div ref={deskGridRef} className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 justify-center mb-8">
        {desks.map((desk) => (
          <Desk
            key={desk.id}
            desk={desk}
            isSelected={selectedDesk?.id === desk.id}
            onSelect={onSelectDesk}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="mt-8 pt-6 border-t border-[#73C5B4]/30">
        <p className="text-sm font-semibold text-[#2F7A6D] mb-4">Legend</p>
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 bg-[#2F7A6D] rounded-md shadow-md"></div>
            <span className="text-[#2F7A6D] text-sm font-medium">Available</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 bg-[#4D9B8A] rounded-md shadow-md opacity-75"></div>
            <span className="text-[#2F7A6D] text-sm font-medium">Booked</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 bg-[#1E5449] rounded-md shadow-md"></div>
            <span className="text-[#2F7A6D] text-sm font-medium">Selected</span>
          </div>
        </div>
      </div>
    </div>
  );
}
