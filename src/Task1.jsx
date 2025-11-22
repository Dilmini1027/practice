import React, {useState} from "react";

function Task1(){
    const[num1, setNum1] = useState(0);
    
    const adding =()=>{
        setNum1 (num1 +1);

    };

    const substraction=()=>{
        setNum1 (num1 -1);

    };

    const multiplication = ()=>{
        setNum1 (num1* 2);

    };

    const reset =()=>{
        setNum1 (0);


    };

    return(
        <div style ={{ backgroundColor:"pink", textAlign:'center', marginTop:'50px'}}>
            <h1>Task 1: Add, Subtract, Multiply</h1>
            <h2 style ={{ fontSize:'48px', color: num1 >0 ? 'green' : num1 <0 ? 'red' : 'black'}}>
                {num1}
            </h2>
            <button onClick={adding}>Add</button>
            <button onClick={substraction}>Subtract</button>
            <button onClick={multiplication}>Multiply</button>
            <button onClick={reset}>Reset</button>
        </div>      
    )


}

export default Task1;