import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    // If "C", clear everything
    if (value === "C") {
      setDisplay("");
    } 
    // If "=", evaluate
    else if (value === "=") {
      try {
        const result = eval(display.replace(/÷/g, "/"));
        setDisplay(result.toString());
      } catch (error) {
        setDisplay("Error");
      }
    } 
    // For numbers/operators: if currently showing name, REPLACE it
    else {
      if (display === "Nhico Francis R. Ignacio") {
        setDisplay(value); // replace name with first number
      } else {
        setDisplay(display + value); // normal append
      }
    }
  };

  const handleSurname = () => {
    setDisplay("Nhico Francis R. Ignacio"); // Show your name in the same display
  };

  return (
    <div className="app-container">
      <h2>Calculator of Nhico Francis R. Ignacio - IT3B</h2>
      <div className="calculator">
        <div className="display">{display || "0"}</div>
        <div className="buttons">
          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
          <button onClick={() => handleClick("÷")}>÷</button>

          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
          <button onClick={() => handleClick("*")}>*</button>

          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
          <button onClick={() => handleClick("-")}>-</button>

          <button onClick={() => handleClick("C")}>C</button>
          <button onClick={() => handleClick("0")}>0</button>
          <button onClick={() => handleClick("=")}>=</button>
          <button onClick={() => handleClick("+")}>+</button>
        </div>

        <button className="surname-btn" onClick={handleSurname}>
          IGNACIO
        </button>
      </div>
    </div>
  );
}

export default App;
