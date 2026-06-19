import { useEffect } from 'react';
import gsap from 'gsap';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    const tl = gsap.timeline();

    // Entrance animation
    tl.fromTo(
      '.toast-notification',
      { opacity: 0, y: -20, x: 20 },
      { opacity: 1, y: 0, x: 0, duration: 0.4, ease: 'back.out' }
    );

    // Auto close after 3 seconds
    const timer = setTimeout(() => {
      tl.to('.toast-notification', {
        opacity: 0,
        y: -20,
        x: 20,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: onClose,
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="toast-notification fixed top-6 right-6 bg-gradient-to-r from-[#7A8B7A] to-[#5F6F5F] text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 backdrop-blur-sm">
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
      <span className="font-medium text-sm">{message}</span>
    </div>
  );
}
