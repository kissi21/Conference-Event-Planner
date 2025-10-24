import React, { useEffect, useState } from 'react';
import './MealSelector.css';

interface MealSelectorProps {
  onSelect: (items: SelectedItem[]) => void;
  showHeading?: boolean;
  maxPeople?: number;
}

type SelectedItem = {
  name: string;
  unitCost: number;
  quantity: number;
};

const meals = [
  { id: 1, name: 'Breakfast', price: 50 },
  { id: 2, name: 'Lunch', price: 60 },
  { id: 3, name: 'High tea', price: 25 },
  { id: 4, name: 'Dinner', price: 70 },
];

const MealSelector: React.FC<MealSelectorProps> = ({ onSelect, showHeading = true, maxPeople }) => {
  const [numberOfPeople, setNumberOfPeople] = useState<number>(0);
  const [selectedMeals, setSelectedMeals] = useState<{ [id: number]: boolean }>({});

  const toggleMeal = (id: number) => {
    setSelectedMeals((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalCost = meals.reduce((sum, meal) => {
    if (selectedMeals[meal.id]) {
      return sum + numberOfPeople * meal.price;
    }
    return sum;
  }, 0);

  useEffect(() => {
    const selectedItems = meals
      .filter((meal) => selectedMeals[meal.id])
      .map((meal) => ({
        name: meal.name,
        unitCost: meal.price,
        quantity: numberOfPeople,
      }));

    onSelect(selectedItems);
  }, [selectedMeals, numberOfPeople, onSelect]);

  const handleSetMax = () => {
    if (maxPeople !== undefined) {
      setNumberOfPeople(maxPeople);
    }
  };

  return (
    <div className="meal-selector-wrapper">
      {showHeading && <h2 className="meal-title">Meals Selection</h2>}

      <div className="people-input-wrapper">
        <label htmlFor="numPeople">Number of People: </label>
        <input
          type="number"
          id="numPeople"
          value={numberOfPeople}
          min={0}
          onChange={(e) => setNumberOfPeople(parseInt(e.target.value) || 0)}
          placeholder="Enter # of attendees"
        />
        {maxPeople !== undefined && (
          <button className="max-button" onClick={handleSetMax}>
            Max
          </button>
        )}
      </div>

      <div className="meal-grid">
        {meals.map((meal) => (
          <div className="meal-card" key={meal.id}>
            <div className="meal-info">
              <p className="meal-name">{meal.name}</p>
              <p className="meal-price">${meal.price} per person</p>
            </div>
            <label className="meal-checkbox">
              <input
                type="checkbox"
                checked={selectedMeals[meal.id] || false}
                onChange={() => toggleMeal(meal.id)}
              />
              Include this meal
            </label>
            <p className="meal-subtotal">
              Total: ${selectedMeals[meal.id] ? meal.price * numberOfPeople : 0}
            </p>
          </div>
        ))}
      </div>

      <div className="meal-total-cost">Total Meal Cost: ${totalCost}</div>
    </div>
  );
};

export default MealSelector;

