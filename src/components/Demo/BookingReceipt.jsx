import { useState } from 'react';
import './BookingReceipt.css';

const BookingReceipt = ({ booking, onClose }) => {
  const [isPrinting, setIsPrinting] = useState(false);

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 500);
  };

  const handleDownload = () => {
    const receiptData = `
PARKING RECEIPT
===============
Booking ID: ${booking.id}
Slot Number: ${booking.slotNumber}
Date: ${booking.date}
Time: ${booking.time}
Duration: ${booking.duration}
Amount: ${booking.amount}
Status: ${booking.status}
===============
Thank you for parking with us!
    `;
    
    const blob = new Blob([receiptData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `parking-receipt-${booking.slotNumber}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="receipt-overlay">
      <div className="receipt-modal">
        <div className="receipt-header">
          <h2>🎫 Parking Receipt</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="receipt-content">
          <div className="receipt-paper">
            <div className="receipt-title">
              <h3>🚗 SMART PARKING</h3>
              <p>Digital Parking Solution</p>
            </div>
            
            <div className="receipt-divider">═══════════════════</div>
            
            <div className="receipt-details">
              <div className="receipt-row">
                <span className="label">Booking ID:</span>
                <span className="value">{booking.id}</span>
              </div>
              <div className="receipt-row">
                <span className="label">Slot Number:</span>
                <span className="value highlight">{booking.slotNumber}</span>
              </div>
              <div className="receipt-row">
                <span className="label">Date:</span>
                <span className="value">{booking.date}</span>
              </div>
              <div className="receipt-row">
                <span className="label">Check-in Time:</span>
                <span className="value">{booking.time}</span>
              </div>
              <div className="receipt-row">
                <span className="label">Duration:</span>
                <span className="value">{booking.duration}</span>
              </div>
              <div className="receipt-row">
                <span className="label">Parking Fee:</span>
                <span className="value amount">{booking.amount}</span>
              </div>
              <div className="receipt-row">
                <span className="label">Status:</span>
                <span className="value status">{booking.status}</span>
              </div>
            </div>
            
            <div className="receipt-divider">═══════════════════</div>
            
            <div className="receipt-footer">
              <p>🎯 Your vehicle is now parked at</p>
              <div className="slot-highlight">SLOT {booking.slotNumber}</div>
              <p>Please keep this receipt for your records</p>
              <div className="qr-placeholder">
                <div className="qr-code">📱 QR</div>
                <small>Scan to track parking</small>
              </div>
            </div>
          </div>
        </div>
        
        <div className="receipt-actions">
          <button 
            className="action-btn print-btn" 
            onClick={handlePrint}
            disabled={isPrinting}
          >
            {isPrinting ? '🖨️ Printing...' : '🖨️ Print Receipt'}
          </button>
          <button className="action-btn download-btn" onClick={handleDownload}>
            💾 Download
          </button>
          <button className="action-btn close-btn-secondary" onClick={onClose}>
            ✅ Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingReceipt;