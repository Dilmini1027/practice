import React, {useState,useEffect} from "react";

function Counter(){
    const [count,setCount]=useState(0);
    console.log("render a UI");

    useEffect(()=> {
        console.log("component did mount or update");
        return()=>{
            console.log("component will unmount");

        };
    },[]);

    useEffect(()=>{
        if (count>0){
            console.log("count is updated");
            console.log("new count"+ count);

        }
    },[count]);

        return(
            <div style ={{textAlign:"center",marginTop:"50px"}}>
                <h1> React counter</h1>
                <p>count : {count}</p>
                <button onClick= {()=> setCount(count+1)}>
                    Increase the count
                </button>
            </div>
        );

       
    }

export default Counter;
    

