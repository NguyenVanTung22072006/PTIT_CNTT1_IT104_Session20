import { useReducer } from "react";

interface State {
  name: string;
  email: string;
}
type Action =
  | { type: "SET_NAME"; payload: string }
  | { type: "SET_EMAIL"; payload: string };

const initialState: State = { name: "", email: "" };
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_EMAIL":
      return { ...state, email: action.payload };
    default:
      return state;
  }
}

export default function UserForm() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <h3>User Form</h3>
      <input
        type="text"
        placeholder="Tên"
        value={state.name}
        onChange={(e) => dispatch({ type: "SET_NAME", payload: e.target.value })}
      />
      <br />
      <input
        type="email"
        placeholder="Email"
        value={state.email}
        onChange={(e) =>
          dispatch({ type: "SET_EMAIL", payload: e.target.value })
        }
      />
      <div>
        <p>Tên: {state.name}</p>
        <p>Email: {state.email}</p>
      </div>
    </div>
  );
}
