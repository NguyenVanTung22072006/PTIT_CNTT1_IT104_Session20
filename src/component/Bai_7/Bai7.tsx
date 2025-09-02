import { useReducer } from "react";

function counterReducer(state: number, action: { type: string }) {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    default:
      return state;
  }
}

export default function Counter() {
  const [count, dispatch] = useReducer(counterReducer, 0);
  return (
    <div className="counter-container">
      <h1>So dem: {count}</h1>
      <div className="button-group">
        <button onClick={() => dispatch({ type: "increment" })}>Tang</button>
        <button onClick={() => dispatch({ type: "decrement" })}>Giam</button>
      </div>
    </div>
  );
}
