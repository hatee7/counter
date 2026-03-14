// App.jsx
import { useState } from "react";
import "./styles.css";

export default function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);

  return (
    <div className="container">
      <h1 className="counter">{count}</h1>

      <button className="big-button plus" onClick={increment}>
        +1
      </button>

      <button className="small-button minus" onClick={decrement}>
        –1 (исправить)
      </button>
    </div>
  );
}
