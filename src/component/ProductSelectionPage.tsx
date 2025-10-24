import React from 'react';
import RoomSelection from './RoomSelection';
import AddonSelector from './AddonSelector';

const ProductSelectionPage: React.FC = () => {
  return (
    <div>
      <RoomSelection />
      <AddonSelector />
    </div>
  );
};

export default ProductSelectionPage;
