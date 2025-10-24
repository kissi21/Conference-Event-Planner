import React, { useEffect, useState } from 'react';
import './RoomSelection.css';

type Room = {
  id: number;
  name: string;
  capacity: number;
  price: number;
  image: string;
};

interface RoomSelectionProps {
  onSelect: (items: SelectedItem[]) => void;
}

type SelectedItem = {
  name: string;
  unitCost: number;
  quantity: number;
};

const rooms: Room[] = [
  {
    id: 1,
    name: 'Conference Room',
    capacity: 15,
    price: 1500,
    image: 'https://th.bing.com/th/id/OIP.lcGggFY-P8EK9FX3vEa_TQHaE8?w=295&h=196&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3',
  },
  {
    id: 2,
    name: 'Auditorium Hall',
    capacity: 200,
    price: 5500,
    image: 'https://th.bing.com/th/id/OIP.pHIXFDK9xDhlL6NWibnupAHaFj?w=168&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7',
  },
  {
    id: 3,
    name: 'Presentation Room',
    capacity: 50,
    price: 3500,
    image: 'https://th.bing.com/th/id/OIP.IxjqF_MUd7IGmUnwVn1QMwHaE-?w=238&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3',
  },
  {
    id: 4,
    name: 'Large Meeting Room',
    capacity: 10,
    price: 1000,
    image: 'https://content-files.shure.com/OriginFiles/BlogPosts/best-layouts-for-conference-rooms/img5.png',
  },
  {
    id: 5,
    name: 'Small Meeting Room',
    capacity: 5,
    price: 800,
    image: 'https://static.vecteezy.com/system/resources/previews/025/500/732/large_2x/modern-conference-room-interior-design-3d-render-concept-of-business-meeting-room-corporate-office-meeting-room-interior-design-ai-generated-free-photo.jpg',
  },
];

const RoomSelection: React.FC<RoomSelectionProps> = ({ onSelect }) => {
  const [quantities, setQuantities] = useState<{ [id: number]: number }>({});

  const handleQuantityChange = (id: number, change: number) => {
    setQuantities((prev) => {
      const updated = {
        ...prev,
        [id]: Math.max((prev[id] || 0) + change, 0),
      };
      return updated;
    });
  };

  useEffect(() => {
    const selectedItems = rooms
      .filter((room) => quantities[room.id] > 0)
      .map((room) => ({
        name: room.name,
        unitCost: room.price,
        quantity: quantities[room.id],
      }));

    onSelect(selectedItems);
  }, [quantities, onSelect]);

  const totalCost = rooms.reduce(
    (sum, room) => sum + room.price * (quantities[room.id] || 0),
    0
  );

  return (
    <div className="room-selection-wrapper">
      <h2 className="room-title">Venue Room Selection</h2>

      <div className="room-grid">
        {rooms.map((room) => (
          <div className="room-card" key={room.id}>
            <img src={room.image} alt={room.name} />
            <div className="room-info">
              <p className="room-name">
                {room.name} (Capacity: {room.capacity})
              </p>
              <p className="room-price">${room.price}</p>
            </div>
            <div className="room-controls">
              <button onClick={() => handleQuantityChange(room.id, -1)}>-</button>
              <span>{quantities[room.id] || 0}</span>
              <button onClick={() => handleQuantityChange(room.id, 1)}>+</button>
            </div>
          </div>
        ))}
      </div>

      <div className="total-cost">Total Cost: ${totalCost}</div>
    </div>
  );
};

export default RoomSelection;
