import { useState, useMemo, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MOCK_DESKS } from './data/desks';
import FloorPlan from './components/FloorPlan';
import Filters from './components/Filters';
import BookingSummary from './components/BookingSummary';
import OccupancyStats from './components/OccupancyStats';
import Toast from './components/Toast';
import './App.css';

function App() {
  const [selectedDesk, setSelectedDesk] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);
  const headerRef = useRef(null);

  useEffect(() => {
    // Header entrance animation
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }
      );
    }
  }, []);

  const filteredDesks = useMemo(() => {
    return MOCK_DESKS.filter((desk) => {
      // Search filter
      if (searchQuery.trim() !== '' && !desk.deskNumber.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Category filter
      switch (activeFilter) {
        case 'window':
          return desk.windowSeat;
        case 'meeting':
          return desk.nearMeetingRoom;
        case 'available':
          return !desk.booked;
        case 'all':
        default:
          return true;
      }
    });
  }, [activeFilter, searchQuery]);

  const handleFilterChange = (newFilter) => {
    setActiveFilter(newFilter);
    setSelectedDesk(null);
    setSearchQuery('');
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setSelectedDesk(null);
  };

  const handleSelectDesk = (desk) => {
    setSelectedDesk(desk);
  };

  const handleShowToast = (message) => {
    setToast(message);
  };

  const handleCloseToast = () => {
    setToast(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8EFED] via-[#D4E4DF] to-[#C5DDD4] py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-12">
          <div className="text-center">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-[#2F7A6D] to-[#1E5449] bg-clip-text text-transparent mb-3">
              Workspace Desk Booking System
            </h1>
            <p className="text-[#2F7A6D] text-lg max-w-2xl mx-auto">
              Efficiently manage and book your preferred workspace. Find the perfect desk that matches your needs.
            </p>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Floor Plan and Filters */}
          <div className="lg:col-span-2 space-y-8">
            <FloorPlan
              desks={filteredDesks}
              selectedDesk={selectedDesk}
              onSelectDesk={handleSelectDesk}
            />
            
            <Filters
              activeFilter={activeFilter}
              onFilterChange={handleFilterChange}
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
            />
          </div>

          {/* Right Column - Summary */}
          <div>
            <BookingSummary 
              selectedDesk={selectedDesk} 
              onShowToast={handleShowToast}
            />
          </div>
        </div>

        {/* Full Width Statistics */}
        <div className="mt-12">
          <OccupancyStats desks={MOCK_DESKS} />
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <Toast message={toast} onClose={handleCloseToast} />
      )}
    </div>
  );
}

export default App;
