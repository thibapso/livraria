"use client";
import { useState } from "react";

export default function Contador() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <br />
      <button onClick={() => count > 0 && setCount(count - 1)}>-</button>
    </div>
  );
}
