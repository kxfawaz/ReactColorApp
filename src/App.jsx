import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ColorList from './ColorList';
import ColorForm from './ColorForm';
import ColorDetail from './ColorDetail';

function App() {

  const [colors, setColors] = useState([
    { name: 'red',   value: '#ff0000' },
    { name: 'green', value: '#00ff00' },
    { name: 'blue',  value: '#0000ff' }
  ]);
   const handleAddColor = newColor => {
    setColors(cs => [...cs, newColor]);
  };
 

  return (
    <>
    <Routes>
      <Route  path="/colors" element={
        <>
        <ColorList colors={colors}/>
        <ColorForm onAddColor={handleAddColor}/>
        </>
        }/>
        <Route path="/colors/:name" element={<ColorDetail colors={colors}/>}/>
      <Route
          path="*"
          element={<Navigate to="/colors" replace />}
        />
    
    </Routes>
    
    </>
  )
}

export default App
