import React, {useState} from "react";

function Calculator(){
    const [count,setCount]=useState(0);
    
    return (
        <div style={{color: "red", marginLeft: "20px", padding: "10px"}}>
            <h1>This is a simple react counter</h1>
            <p> the count is {count} </p>

            <button style={{padding:"20px"}} onClick={()=> setCount(count+1)}>
                Increase the count
            </button>

        </div>
    );

}

    


export default Calculator;