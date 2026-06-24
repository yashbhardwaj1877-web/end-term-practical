import { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const checkEvenOdd = () => {
    if (number === "") {
      setResult("Please enter a number");
      return;
    }

    const num = parseInt(number);

    if (num % 2 === 0) {
      setResult(`${num} is Even`);
    } else {
      setResult(`${num} is Odd`);
    }
  };

  return (
    <div className="container">
      <h1>Even or Odd Checker</h1>

      <input
        type="number"
        placeholder="Enter a number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />

      <button onClick={checkEvenOdd}>Check</button>

      {result && <h2>{result}</h2>}
    </div>
  );
}

export default App;