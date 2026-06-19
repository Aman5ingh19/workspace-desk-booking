import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function OccupancyStats({ desks }) {
  const containerRef = useRef(null);
  const barsRef = useRef([]);

  const totalDesks = desks.length;
  const bookedDesks = desks.filter(desk => desk.booked).length;
  const availableDesks = totalDesks - bookedDesks;
  const occupancyPercentage = Math.round((bookedDesks / totalDesks) * 100);

  const stats = [
    { label: 'Total Desks', value: totalDesks, color: 'from-[#2F7A6D] to-[#1E5449]' },
    { label: 'Booked Desks', value: bookedDesks, color: 'from-[#4D9B8A] to-[#3A8577]' },
    { label: 'Available Desks', value: availableDesks, color: 'from-[#73C5B4] to-[#5BB1A0]' },
    { label: 'Occupancy %', value: `${occupancyPercentage}%`, color: 'from-[#2F7A6D] to-[#73C5B4]' },
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    // Container entrance
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );

    // Staggered card animation
    const cards = containerRef.current.querySelectorAll('.stat-card');
    gsap.fromTo(
      cards,
      { opacity: 0, scale: 0.9, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.5,
        ease: 'back.out',
        stagger: 0.1,
      }
    );

    // Animate progress bar
    const progressFill = containerRef.current.querySelector('.progress-fill');
    if (progressFill) {
      gsap.fromTo(
        progressFill,
        { width: '0%' },
        {
          width: `${occupancyPercentage}%`,
          duration: 1.2,
          ease: 'power2.out',
          delay: 0.3,
        }
      );
    }
  }, [occupancyPercentage]);

  return (
    <div ref={containerRef} className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-[#73C5B4]/20 transition-all duration-300">
      <h3 className="text-2xl font-bold text-[#2F7A6D] mb-8">Occupancy Statistics</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card rounded-xl p-6 text-white bg-gradient-to-br hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{
            backgroundImage: `linear-gradient(to bottom right, ${stat.color === 'from-[#2F7A6D] to-[#1E5449]' ? '#2F7A6D, #1E5449' : stat.color === 'from-[#4D9B8A] to-[#3A8577]' ? '#4D9B8A, #3A8577' : stat.color === 'from-[#73C5B4] to-[#5BB1A0]' ? '#73C5B4, #5BB1A0' : '#2F7A6D, #73C5B4'})`
          }}>
            <p className="text-sm font-medium mb-2 opacity-90">{stat.label}</p>
            <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Occupancy Progress Section */}
      <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 border border-[#73C5B4]/20">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-[#2F7A6D]">Overall Office Utilization</span>
          <span className="text-lg font-bold text-[#2F7A6D] bg-[#73C5B4]/20 px-3 py-1 rounded-full">{occupancyPercentage}%</span>
        </div>
        
        <div className="w-full bg-[#D4E4DF] rounded-full h-4 overflow-hidden shadow-inner">
          <div
            ref={(el) => {
              if (el) barsRef.current[0] = el;
            }}
            className="progress-fill bg-gradient-to-r from-[#2F7A6D] via-[#73C5B4] to-[#2F7A6D] h-full rounded-full transition-all duration-500 shadow-lg"
          ></div>
        </div>

        <div className="mt-4 text-xs text-[#2F7A6D] flex justify-between">
          <span>Desks booked: {bookedDesks}</span>
          <span>Desks available: {availableDesks}</span>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-6 pt-6 border-t border-[#73C5B4]/30 grid grid-cols-2 gap-4 text-center">
        <div>
          <p className="text-sm text-[#2F7A6D] font-medium">Occupancy Rate</p>
          <p className="text-2xl font-bold text-[#2F7A6D] mt-1">{occupancyPercentage}%</p>
        </div>
        <div>
          <p className="text-sm text-[#2F7A6D] font-medium">Availability Rate</p>
          <p className="text-2xl font-bold text-[#73C5B4] mt-1">{100 - occupancyPercentage}%</p>
        </div>
      </div>
    </div>
  );
}
