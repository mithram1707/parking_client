import { useState, useEffect } from 'react';
import ParkingGrid from '../ParkingGrid/ParkingGrid';
import TodoList from '../TodoList/TodoList';
import './Dashboard.css';

const ClientDashboard = () => {
  const [userInfo, setUserInfo] = useState({});
  const [parkingHistory, setParkingHistory] = useState([]);

  useEffect(() => {
    fetchUserInfo();
    fetchParkingHistory();
  }, []);

  const fetchUserInfo = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/user/profile', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      setUserInfo(data);
    } catch (err) {
      console.error('Failed to fetch user info');
    }
  };

  const fetchParkingHistory = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/user/parking-history', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      setParkingHistory(data);
    } catch (err) {
      console.error('Failed to fetch parking history');
    }
  };

  const releaseParkingSlot = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/parking/release', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (response.ok) {
        fetchUserInfo();
        fetchParkingHistory();
      }
    } catch (err) {
      console.error('Failed to release parking slot');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    window.location.href = '/login';
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>🚗 Welcome, {userInfo.name}</h1>
        <button onClick={logout} className="logout-btn">Logout</button>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>Find Parking</h2>
          <ParkingGrid userRole="client" />
          {userInfo.currentParkingSlot && (
            <div className="current-parking">
              <h3>Currently Parked at: Slot {userInfo.currentParkingSlot}</h3>
              <button onClick={releaseParkingSlot} className="release-btn">
                Release Parking Slot
              </button>
            </div>
          )}
        </div>

        <div className="dashboard-section">
          <h2>Parking History</h2>
          <div className="history-list">
            {parkingHistory.length > 0 ? (
              parkingHistory.map((record, index) => (
                <div key={index} className="history-item">
                  <div className="history-slot">Slot {record.slotNumber}</div>
                  <div className="history-date">
                    {new Date(record.parkedAt).toLocaleDateString()}
                  </div>
                  <div className="history-duration">
                    {record.releasedAt ? 
                      `${Math.round((new Date(record.releasedAt) - new Date(record.parkedAt)) / (1000 * 60 * 60))}h` : 
                      'Active'
                    }
                  </div>
                </div>
              ))
            ) : (
              <p>No parking history yet.</p>
            )}
          </div>
        </div>

        <div className="dashboard-section">
          <h2>My Todo List</h2>
          <TodoList />
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;