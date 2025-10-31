import { createContext, useContext, useMemo, useReducer } from "react";

const initial = { items: [], total: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exists = state.items.find((i) => i.id === action.payload.id);
      const items = exists
        ? state.items.map((i) =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [...state.items, { ...action.payload, quantity: 1 }];
      const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
      return { items, total };
    }
    case "REMOVE": {
      const items = state.items.filter((i) => i.id !== action.payload.id);
      const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
      return { items, total };
    }
    case "UPDATE_QTY": {
      const items = state.items
        .map((i) =>
          i.id === action.payload.id
            ? { ...i, quantity: action.payload.quantity }
            : i
        )
        .filter((i) => i.quantity > 0);
      const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
      return { items, total };
    }
    case "CLEAR":
      return initial;
    default:
      return state;
  }
}

export const CartContext = createContext(null);

export function CartProvider({ children }) {

  const [state, dispatch] = useReducer(reducer, initial);

  const value = useMemo(
    () => ({
      ...state,
      add: (p) => dispatch({ type: "ADD", payload: p }),
      remove: (id) => dispatch({ type: "REMOVE", payload: { id } }),
      updateQuantity: (id, quantity) =>
        dispatch({
          type: "UPDATE_QTY",
          payload: {
            id,
            quantity,
          },
        }),
      clear: () => dispatch({ type: "CLEAR" }),
    }),
    [state]
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

