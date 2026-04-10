"use client";
import { useState } from "react";
// this is a client component, which means it will be rendered on the client side
// and can use state and other React features that are not available in server components
export default function Counter({ users }) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>Counter</h1>
      <h2>Users</h2>
      <p>{users.length} users</p>
      <p>{count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
      <button onClick={() => setCount((c) => c - 1)}>-</button>
    </div>
  );
}
