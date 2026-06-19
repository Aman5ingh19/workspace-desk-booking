import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function Desk({ desk, isSelected, onSelect }) {
  const deskRef = useRef(null);

  useEffect(() => {
    const element = deskRef.current;
    if (!element) return;

    const handleMouseEnter = () => {
      if (!desk.booked) {
        gsap.to(element, {
          scale: 1.15,
          duration: 0.3,
          ease: 'back.out',
        });
      }
    };

    const handleMouseLeave = () => {
      gsap.to(element, {
        scale: 1,
        duration: 0.3,
        ease: 'back.out',
      });
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [desk.booked]);

  const handleClick = () => {
    if (!desk.booked && !isSelected) {
      onSelect(desk);
      // Pop animation on selection
      gsap.to(deskRef.current, {
        scale: 0.95,
        duration: 0.15,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out',
      });
    } else if (isSelected) {
      onSelect(null);
    }
  };

  let bgColor = 'bg-[#2F7A6D] hover:bg-[#1E5449]';
  let shadowColor = 'shadow-[#2F7A6D]/30';
  
  if (desk.booked) {
    bgColor = 'bg-[#4D9B8A] cursor-not-allowed opacity-75';
    shadowColor = 'shadow-[#4D9B8A]/30';
  } else if (isSelected) {
    bgColor = 'bg-[#1E5449] hover:bg-[#153D35]';
    shadowColor = 'shadow-[#1E5449]/40';
  }

  return (
    <button
      ref={deskRef}
      onClick={handleClick}
      disabled={desk.booked}
      className={`
        w-16 h-16 rounded-lg font-semibold text-white transition-all duration-200
        ${bgColor}
        ${!desk.booked ? 'cursor-pointer' : ''}
        shadow-lg ${shadowColor}
        flex items-center justify-center
        transform
        ${!desk.booked ? '' : ''}
        backdrop-blur-sm
        border border-white/20
        will-change-transform
      `}
      title={`${desk.deskNumber}${desk.booked ? ' (Booked)' : ''}`}
    >
      <span className="text-sm font-bold">{desk.deskNumber}</span>
    </button>
  );
}
