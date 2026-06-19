import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function BookingSummary({ selectedDesk, onShowToast }) {
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    if (selectedDesk && contentRef.current) {
      // Entrance animation for content
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out' }
      );
    }
  }, [selectedDesk]);

  const handleBookDesk = () => {
    if (selectedDesk) {
      onShowToast(`✨ Desk ${selectedDesk.deskNumber} selected successfully!`);
    }
  };

  if (!selectedDesk) {
    return (
      <div ref={containerRef} className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6 mb-8 border border-[#73C5B4]/20 transition-all duration-300 h-fit sticky top-8">
        <h3 className="text-lg font-bold text-[#2F7A6D] mb-4">Booking Summary</h3>
        <div className="flex flex-col items-center justify-center py-12">
          <svg className="w-12 h-12 text-[#73C5B4] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-[#2F7A6D] text-center font-medium">Select a desk to see booking details</p>
        </div>
      </div>
    );
  }

  const bookingDetails = [
    { label: 'Desk Number', value: selectedDesk.deskNumber, icon: '🏷️' },
    { label: 'Window Seat', value: selectedDesk.windowSeat ? 'Yes' : 'No', icon: '🪟' },
    { label: 'Near Meeting Room', value: selectedDesk.nearMeetingRoom ? 'Yes' : 'No', icon: '🤝' },
    { label: 'Status', value: selectedDesk.booked ? 'Booked' : 'Available', icon: '📍' },
    { label: 'Desk ID', value: selectedDesk.id, icon: '🔑' },
  ];

  return (
    <div ref={containerRef} className="bg-gradient-to-br from-[#73C5B4]/10 to-[#2F7A6D]/10 backdrop-blur-md rounded-2xl shadow-xl p-6 mb-8 border border-[#73C5B4]/20 transition-all duration-300 h-fit sticky top-8">
      <h3 className="text-lg font-bold text-[#2F7A6D] mb-4 flex items-center gap-2">
        <span className="text-2xl">📋</span>
        Booking Summary
      </h3>
      
      <div ref={contentRef} className="space-y-4">
        {bookingDetails.map((detail, index) => (
          <div key={index} className="flex items-start justify-between pb-3 border-b border-[#73C5B4]/30 last:border-0">
            <div className="flex items-center gap-2">
              <span className="text-lg">{detail.icon}</span>
              <span className="text-[#2F7A6D] font-medium text-sm">{detail.label}</span>
            </div>
            <span className={`font-bold text-right ${
              detail.label === 'Status' && detail.value === 'Booked' 
                ? 'text-[#4D9B8A]' 
                : 'text-[#2F7A6D]'
            }`}>
              {detail.value}
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={handleBookDesk}
        className="w-full mt-6 bg-gradient-to-r from-[#2F7A6D] to-[#1E5449] hover:from-[#26665A] hover:to-[#153D35] text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 backdrop-blur-sm"
      >
        <span>✓</span>
        Book This Desk
      </button>

      <p className="text-xs text-[#2F7A6D] mt-3 text-center">Click to book or close to deselect</p>
    </div>
  );
}
