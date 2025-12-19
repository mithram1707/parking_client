import { useState, useEffect } from 'react';
import './ParkingGrid.css';

const ParkingGrid = ({ userRole, onSlotSelect }) => {
  const [parkingSlots, setParkingSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [userParkedSlot, setUserParkedSlot] = useState(null);

  useEffect(() => {
    fetchParkingSlots();
    if (userRole === 'client') {
      fetchUserParkedSlot();
    }
  }, [userRole]);

  const fetchParkingSlots = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/parking/slots', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      setParkingSlots(data);
    } catch (err) {
      console.error('Failed to fetch parking slots');
    }
  };

  const fetchUserParkedSlot = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/parking/user-slot', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      if (data.slotNumber) {
        setUserParkedSlot(data.slotNumber);
      }
    } catch (err) {
      console.error('Failed to fetch user parked slot');
    }
  };

  const handleSlotClick = async (slot) => {
    if (userRole === 'admin') {
      // Admin can toggle slot status
      try {
        const response = await fetch(`http://localhost:5000/api/parking/slots/${slot._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({ status: slot.status === 'available' ? 'occupied' : 'available' })
        });
        if (response.ok) {
          fetchParkingSlots();
        }
      } catch (err) {
        console.error('Failed to update slot');
      }
    } else if (userRole === 'client' && slot.status === 'available') {
      // Client can book available slots
      try {
        const response = await fetch('http://localhost:5000/api/parking/book', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({ slotId: slot._id })
        });
        if (response.ok) {
          fetchParkingSlots();
          fetchUserParkedSlot();
        }
      } catch (err) {
        console.error('Failed to book slot');
      }
    }
  };

  const availableSlots = parkingSlots.filter(slot => slot.status === 'available').length;
  const totalSlots = parkingSlots.length;

  return (
    <div className="parking-grid-container">
      <div className="parking-stats">
        <div className="stat-card">
          <h3>Available Slots</h3>
          <span className="stat-number available">{availableSlots}</span>
        </div>
        <div className="stat-card">
          <h3>Occupied Slots</h3>
          <span className="stat-number occupied">{totalSlots - availableSlots}</span>
        </div>
        <div className="stat-card">
          <h3>Total Slots</h3>
          <span className="stat-number total">{totalSlots}</span>
        </div>
      </div>

      {userParkedSlot && (
        <div className="user-parked-info">
          <h3>🚗 Your car is parked at slot: <span className="slot-number">{userParkedSlot}</span></h3>
        </div>
      )}

      {availableSlots === 0 && (
        <div className="alert full-alert">
          🚨 Parking is FULL! No available slots.
        </div>
      )}

      <div className="parking-grid">
        {parkingSlots.map((slot) => (
          <div
            key={slot._id}
            className={`parking-slot ${slot.status} ${slot.slotNumber === userParkedSlot ? 'user-slot' : ''}`}
            onClick={() => handleSlotClick(slot)}
          >
            <div className="slot-number">{slot.slotNumber}</div>
            <div className="slot-status">
              {slot.status === 'available' ? '🟢' : '🔴'}
            </div>
            {slot.slotNumber === userParkedSlot && <div className="user-indicator">YOUR CAR</div>}
          </div>
        ))}
      </div>

      <div className="legend">
        <div className="legend-item">
          <span className="legend-color available"></span>
          Available
        </div>
        <div className="legend-item">
          <span className="legend-color occupied"></span>
          Occupied
        </div>
        <div className="legend-item">
          <span className="legend-color user-slot"></span>
          Your Car
        </div>
      </div>
    </div>
  );
};

export default ParkingGrid;