import React from 'react';
import './ShowDetails.css';

interface ShowDetailsProps {
  items: {
    name: string;
    unitCost: number;
    quantity: number | string;
    type?: string;
  }[];
  onClose: () => void;
}

const ShowDetails: React.FC<ShowDetailsProps> = ({ items, onClose }) => {
  const calculateSubtotal = (unitCost: number, quantity: number | string) => {
    const qty = typeof quantity === 'string' ? parseInt(quantity) || 0 : quantity;
    return unitCost * qty;
  };

  const totalCost = items.reduce((acc, item) => {
    const subtotal = calculateSubtotal(item.unitCost, item.quantity);
    return acc + subtotal;
  }, 0);

  const groupedItems = items.reduce((groups: { [key: string]: typeof items }, item) => {
    const type = item.type || 'Others';
    if (!groups[type]) {
      groups[type] = [];
    }
    groups[type].push(item);
    return groups;
  }, {});

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Total Cost for the Event</h2>
        <h1>${totalCost.toLocaleString()}</h1>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Unit Cost</th>
              <th>Quantity</th>
              <th>Total Cost</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(groupedItems).map(([type, items]) => (
              <React.Fragment key={type}>
                <tr>
                  <td colSpan={4} style={{ fontWeight: 'bold', background: '#f0f0f0' }}>
                    Selected {type}s
                  </td>
                </tr>
                {items.map((item, idx) => {
                  const subtotal = calculateSubtotal(item.unitCost, item.quantity);
                  return (
                    <tr key={idx}>
                      <td>{item.name}</td>
                      <td>${item.unitCost}</td>
                      <td>{item.quantity}</td>
                      <td>${subtotal.toLocaleString()}</td>
                    </tr>
                  );
                })}
              </React.Fragment>
            ))}
          </tbody>
        </table>

        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default ShowDetails;
