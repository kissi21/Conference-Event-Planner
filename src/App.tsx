import React, { useState } from 'react';
import LandingPage from './component/LandingPage';
import Header from './component/Header';
import RoomSelection from './component/RoomSelection';
import AddonSelector from './component/AddonSelector';
import MealSelector from './component/MealSelector';
import ShowDetails from './component/ShowDetails';

const rooms = [
  { id: 1, name: 'Conference Room', capacity: 15, price: 1500 },
  { id: 2, name: 'Auditorium Hall', capacity: 200, price: 5500 },
  { id: 3, name: 'Presentation Room', capacity: 50, price: 3500 },
  { id: 4, name: 'Large Meeting Room', capacity: 10, price: 1000 },
  { id: 5, name: 'Small Meeting Room', capacity: 5, price: 800 },
];

const App: React.FC = () => {
  const [showVenue, setShowVenue] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [viewMode, setViewMode] = useState<'venue' | 'addons' | 'meals'>('venue');

  const [selectedRooms, setSelectedRooms] = useState<any[]>([]);
  const [selectedAddons, setSelectedAddons] = useState<any[]>([]);
  const [selectedMeals, setSelectedMeals] = useState<any[]>([]);

  const allSelectedItems = [
    ...selectedRooms.map(room => ({ ...room, type: 'Room' })),
    ...selectedAddons.map(addon => ({ ...addon, type: 'Add-on' })),
    ...selectedMeals.map(meal => ({ ...meal, type: 'Meal' }))
  ];

  const handleBackToVenue = () => {
    setViewMode('venue');
  };

  return (
    <div>
      {!showVenue ? (
        <LandingPage onGetStarted={() => setShowVenue(true)} />
      ) : (
        <>
          <Header
            viewMode={viewMode}
            onShowDetails={() => setShowDetails(true)}
            onNavChange={(mode) => setViewMode(mode)}
          />

          {viewMode === 'venue' && (
            <>
              <RoomSelection
                selected={selectedRooms}
                onSelect={setSelectedRooms}
              />
              <AddonSelector
                selected={selectedAddons}
                onSelect={setSelectedAddons}
                showHeading={false}
              />
              <MealSelector
                selected={selectedMeals}
                onSelect={setSelectedMeals}
                showHeading={false}
              />
            </>
          )}

          {viewMode === 'addons' && (
            <div style={{ padding: '2rem' }}>
              <button onClick={handleBackToVenue} style={{ marginBottom: '1.5rem' }}>
                ← Back to Venue
              </button>
              <AddonSelector
                selected={selectedAddons}
                onSelect={setSelectedAddons}
                showHeading={false}
              />
            </div>
          )}

          {viewMode === 'meals' && (
            <div style={{ padding: '2rem' }}>
              <button onClick={handleBackToVenue} style={{ marginBottom: '1.5rem' }}>
                ← Back to Venue
              </button>
              <MealSelector
                selected={selectedMeals}
                onSelect={setSelectedMeals}
                showHeading={false}
              />
            </div>
          )}
        </>
      )}

      {showDetails && (
        <ShowDetails
          items={allSelectedItems}
          onClose={() => setShowDetails(false)}
        />
      )}
    </div>
  );
};

export default App;
