import React, { useState } from "react";

function Calculation() {
  const [number, setNumber] = useState(0);

  const increase = () => {
    setNumber(number + 1);
  };

  const decrease = () => {
    setNumber(number - 1);
  };

  const reset = () => {
    setNumber(0);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Number Counter</h1>
      <h2 style={{ fontSize: '48px', color: number > 0 ? 'green' : number < 0 ? 'red' : 'black' }}>
        {number}
      </h2>
      
      <div style={{ marginTop: '20px' }}>
        <button 
          onClick={increase}
          style={{
            padding: '12px 24px',
            margin: '0 8px',
            fontSize: '16px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Increase
        </button>
        
        <button 
          onClick={decrease}
          style={{
            padding: '12px 24px',
            margin: '0 8px',
            fontSize: '16px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Decrease
        </button>
        
        <button 
          onClick={reset}
          style={{
            padding: '12px 24px',
            margin: '0 8px',
            fontSize: '16px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Calculation;