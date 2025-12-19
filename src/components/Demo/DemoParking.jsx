import { useState, useEffect } from 'react';
import BookingReceipt from './BookingReceipt';
import './DemoParking.css';

const DemoParking = () => {
  const [parkingSlots, setParkingSlots] = useState([]);
  const [userParkedSlot, setUserParkedSlot] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [currentBooking, setCurrentBooking] = useState(null);

  useEffect(() => {
    // Initialize demo parking slots
    const slots = [];
    for (let i = 1; i <= 20; i++) {
      slots.push({
        id: i,
        slotNumber: `A${i}`,
        status: Math.random() > 0.6 ? 'available' : 'occupied'
      });
    }
    setParkingSlots(slots);
  }, []);

  const generateBookingId = () => {
    return 'PK' + Date.now().toString().slice(-6) + Math.random().toString(36).substr(2, 3).toUpperCase();
  };

  const handleSlotClick = (slot) => {
    if (slot.status === 'available') {
      // Book the slot
      const updatedSlots = parkingSlots.map(s => 
        s.id === slot.id ? { ...s, status: 'occupied', bookedByUser: true } : s
      );
      setParkingSlots(updatedSlots);
      setUserParkedSlot(slot.slotNumber);
      
      // Create booking receipt data
      const now = new Date();
      const booking = {
        id: generateBookingId(),
        slotNumber: slot.slotNumber,
        date: now.toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        time: now.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: true 
        }),
        duration: '2 Hours (Estimated)',
        amount: '$5.00',
        status: 'CONFIRMED'
      };
      
      setCurrentBooking(booking);
      setShowReceipt(true);
      
      // Check if parking is full
      const availableCount = updatedSlots.filter(s => s.status === 'available').length;
      if (availableCount === 0) {
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 5000);
      }
    } else if (slot.bookedByUser) {
      // Release the slot
      const updatedSlots = parkingSlots.map(s => 
        s.id === slot.id ? { ...s, status: 'available', bookedByUser: false } : s
      );
      setParkingSlots(updatedSlots);
      setUserParkedSlot(null);
      setShowAlert(false);
    }
  };

  const availableSlots = parkingSlots.filter(slot => slot.status === 'available').length;
  const occupiedSlots = parkingSlots.length - availableSlots;
  const userBookedSlots = parkingSlots.filter(slot => slot.bookedByUser).length;

  return (
    <div className="demo-parking">
      <header className="demo-header">
        <h1>🚗 Parking Slot Detection Demo</h1>
        <p>Click on green slots to book • Click on blue slots to release</p>
      </header>

      <div className="parking-stats">
        <div className="stat-card available">
          <h3>Available Slots</h3>
          <span className="stat-number">{availableSlots}</span>
        </div>
        <div className="stat-card occupied">
          <h3>Occupied Slots</h3>
          <span className="stat-number">{occupiedSlots}</span>
        </div>
        <div className="stat-card user-booked">
          <h3>Your Bookings</h3>
          <span className="stat-number">{userBookedSlots}</span>
        </div>
      </div>

      {userParkedSlot && (
        <div className="user-parked-info">
          <h3>🚗 Your car is parked at slot: <span className="slot-number">{userParkedSlot}</span></h3>
          <p>Click on the blue slot to release parking</p>
        </div>
      )}

      {showAlert && (
        <div className="alert full-alert">
          🚨 PARKING IS FULL! No available slots remaining.
        </div>
      )}

      <div className="parking-grid">
        {parkingSlots.map((slot) => (
          <div
            key={slot.id}
            className={`parking-slot ${slot.status} ${slot.bookedByUser ? 'user-slot' : ''}`}
            onClick={() => handleSlotClick(slot)}
          >
            <div className="slot-number">{slot.slotNumber}</div>
            <div className="slot-status">
              {slot.bookedByUser ? '🚗' : slot.status === 'available' ? '🟢' : '🔴'}
            </div>
            {slot.bookedByUser && <div className="user-indicator">YOUR CAR</div>}
          </div>
        ))}
      </div>

      <div className="legend">
        <div className="legend-item">
          <span className="legend-color available"></span>
          Available (Click to Book)
        </div>
        <div className="legend-item">
          <span className="legend-color occupied"></span>
          Occupied
        </div>
        <div className="legend-item">
          <span className="legend-color user-slot"></span>
          Your Car (Click to Release)
        </div>
      </div>

      <div className="demo-features">
        <h3>✨ Features Demonstrated:</h3>
        <ul>
          <li>✅ Real-time slot availability</li>
          <li>✅ Interactive slot booking</li>
          <li>✅ Car location tracking</li>
          <li>✅ Parking full alerts</li>
          <li>✅ Visual slot status</li>
          <li>✅ Statistics dashboard</li>
        </ul>
      </div>
      
      {showReceipt && currentBooking && (
        <BookingReceipt 
          booking={currentBooking} 
          onClose={() => setShowReceipt(false)} 
        />
      )}
    </div>
  );
};

export default DemoParking;