import React from 'react'
import './LearnComponents.css';
import { useState , useEffect } from "react";

export const LearnComponents = () => {
    const [firstNumber, setFirstNumber] = useState("");
    const [secondNumber, setSecondNumber] = useState("");
    const [result, setResult] = useState("");

    const AddBtn = () =>{

         setResult(Number(firstNumber) + Number(secondNumber));
    };
    const SubBtn = () =>{

         setResult(Number(firstNumber) - Number(secondNumber));

    };
    const MulBtn = () =>{

         setResult(Number(firstNumber) * Number(secondNumber));

    };
    const DivBtn = () =>{
        if (Number(secondNumber) === 0) {
            setResult("Cannot divide by 0");
            return;
        }   
         setResult(Number(firstNumber) / Number(secondNumber));

    };

    useEffect(() => {
        if (firstNumber === "" || secondNumber === "") {
        setResult("");
        }
    }, [firstNumber, secondNumber]);

  return (
    <div className="card">
      <h1>Simple Calculator</h1>

      <label htmlFor="firstNumber">Enter First Number: </label>
      <input type="text" id="firstNumber" value={firstNumber} onChange={(e) => setFirstNumber(e.target.value)}placeholder="Enter a Value" /><br/>

      <label htmlFor="secondNumber">Enter Second Number: </label>
      <input type="text" id="secondNumber" value={secondNumber} onChange={(e) => setSecondNumber(e.target.value)} placeholder="Enter a Value" /><br/>

      <button onClick={AddBtn}>Add</button>
      <button onClick={SubBtn}>Subtract</button>
      <button onClick={MulBtn}>Multiply</button>
      <button onClick={DivBtn}>Divide</button>

       <h2>Result: {result}</h2>
    </div>
  )
}

