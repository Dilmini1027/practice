import React,{useState} from "react";

function Multiplication(){
    const[num1, setNum1] = useState(500);
    

    const multiply = ()=>{
        setNum1 (num1 * 10);
    };

    const divide =()=>{
        setNum1 (num1 / 10);
    }; 
    const reset =()=>{
        setNum1 (500);
    };  
    


return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Multiplication and Division</h1>
      <h2 style={{ fontSize: '48px', color: num1 > 0 ? 'green' : num1 < 0 ? 'red' : 'black' }}>
        {num1}
      </h2>
      
      <div style={{ marginTop: '20px' }}>
        <button 
          onClick={multiply}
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
          Multiply
        </button>
        
        <button 
          onClick={divide}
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
          Divide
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


export default Multiplication;