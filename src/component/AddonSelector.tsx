import React, { useEffect, useState } from 'react';
import './AddonSelector.css';

type Addon = {
  id: number;
  name: string;
  price: number;
  image: string;
};

interface AddonSelectorProps {
  onSelect: (items: SelectedItem[]) => void;
  selected?: SelectedItem[];
  showHeading?: boolean;
}

type SelectedItem = {
  name: string;
  unitCost: number;
  quantity: number;
};

const addons: Addon[] = [
  { id: 1, name: 'Speakers', price: 35, image: 'https://th.bing.com/th/id/OIP.HE6GoR3nkhFaBM2yKvGiUgHaEK?w=299&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3' },
  { id: 2, name: 'Microphones', price: 45, image: 'https://tse4.mm.bing.net/th/id/OIP.G2iDXQmViwRDCIqKQxggbgHaD8?pid=Api&P=0&h=180' },
  { id: 3, name: 'Whiteboards', price: 80, image: 'https://th.bing.com/th/id/OIP.BaWV7n6VVcu6p-_E9jtSdgHaGD?w=220&h=181&c=7&r=0&o=5&dpr=1.5&pid=1.7' },
  { id: 4, name: 'Projectors', price: 200, image: 'https://tse4.mm.bing.net/th/id/OIP.UTtPy8Q-edtwN69Rv2afyQHaE7?pid=Api&P=0&h=180' },
  { id: 5, name: 'Signage', price: 80, image: 'https://tse1.mm.bing.net/th/id/OIP.OE2PNh6UiCOrxHcFWu4J_gHaEM?pid=Api&P=0&h=180' },
];

const AddonSelector: React.FC<AddonSelectorProps> = ({ onSelect, selected = [], showHeading = true }) => {
  const [quantities, setQuantities] = useState<{ [id: number]: number }>({});
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (!initialized && selected.length > 0) {
      const newQuantities: { [id: number]: number } = {};

      selected.forEach((item) => {
        const matchedAddon = addons.find(addon =>
          addon.name.trim().toLowerCase() === item.name.trim().toLowerCase()
        );
        if (matchedAddon) {
          newQuantities[matchedAddon.id] = item.quantity;
        }
      });

      setQuantities(newQuantities);
      setInitialized(true);
    }
  }, [selected, initialized]);

  const handleQuantityChange = (id: number, change: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) + change, 0),
    }));
  };

  useEffect(() => {
    const selectedItems = addons
      .filter((addon) => quantities[addon.id] && quantities[addon.id] > 0)
      .map((addon) => ({
        name: addon.name,
        unitCost: addon.price,
        quantity: quantities[addon.id],
      }));

    onSelect(selectedItems);
  }, [quantities, onSelect]);

  const totalCost = addons.reduce(
    (sum, item) => sum + (quantities[item.id] || 0) * item.price,
    0
  );

  return (
    <div className="addon-selection-wrapper">
      {showHeading && <h2 className="addon-title">Add-on Equipment Selection</h2>}

      <div className="addon-grid">
        {addons.map((addon) => (
          <div key={addon.id} className="addon-card">
            <img src={addon.image} alt={addon.name} className="addon-image" />
            <p className="addon-name">{addon.name}</p>
            <p className="addon-price">${addon.price}</p>
            <div className="addon-controls">
              <button onClick={() => handleQuantityChange(addon.id, -1)}>-</button>
              <span>{quantities[addon.id] || 0}</span>
              <button onClick={() => handleQuantityChange(addon.id, 1)}>+</button>
            </div>
          </div>
        ))}
      </div>

      <div className="addon-total-cost">Total Add-on Cost: ${totalCost}</div>
    </div>
  );
};

export default AddonSelector;
