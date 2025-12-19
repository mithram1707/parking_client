import { useState, useEffect } from 'react';
import ParkingGrid from '../ParkingGrid/ParkingGrid';
import TodoList from '../TodoList/TodoList';
import './Dashboard.css';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [parkingStats, setParkingStats] = useState({});
  const [newSlotNumber, setNewSlotNumber] = useState('');

  useEffect(() => {
    fetchUsers();
    fetchParkingStats();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/users', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      console.error('Failed to fetch users');
    }
  };

  const fetchParkingStats = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/stats', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      setParkingStats(data);
    } catch (err) {
      console.error('Failed to fetch stats');
    }
  };

  const addParkingSlot = async () => {
    if (!newSlotNumber) return;
    try {
      const response = await fetch('http://localhost:5000/api/admin/slots', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ slotNumber: newSlotNumber })
      });
      if (response.ok) {
        setNewSlotNumber('');
        fetchParkingStats();
      }
    } catch (err) {
      console.error('Failed to add slot');
    }
  };

  const deleteUser = async (userId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (response.ok) {
        fetchUsers();
      }
    } catch (err) {
      console.error('Failed to delete user');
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
        <h1>🚗 Admin Dashboard</h1>
        <button onClick={logout} className="logout-btn">Logout</button>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>Parking Management</h2>
          <div className="admin-controls">
            <div className="add-slot-form">
              <input
                type="text"
                placeholder="New slot number (e.g., A1)"
                value={newSlotNumber}
                onChange={(e) => setNewSlotNumber(e.target.value)}
              />
              <button onClick={addParkingSlot}>Add Slot</button>
            </div>
          </div>
          <ParkingGrid userRole="admin" />
        </div>

        <div className="dashboard-section">
          <h2>User Management</h2>
          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>
                      <button 
                        onClick={() => deleteUser(user._id)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Todo List</h2>
          <TodoList />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;