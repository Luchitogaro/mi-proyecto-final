import { useCart } from "../hooks/useCart";

export default function Cart() {
  const { items, total, updateQuantity, remove, clear } = useCart();

  
  if (!items.length) return <p>Carrito vacío</p>;
  return (
    <section>
      {items.map((producto) => (
        <div key={producto.id} className="row">
          <span>{producto.title}</span>
          <span>${producto.price}</span>
          <div>
            <button onClick={() => updateQuantity(producto.id, producto.quantity - 1)}>
              -
            </button>
            <span>{producto.quantity}</span>
            <button onClick={() => updateQuantity(producto.id, producto.quantity + 1)}>
              +
            </button>
          </div>
          <button onClick={() => remove(producto.id)}>Eliminar</button>
        </div>
      ))}
      <hr />
      <p>
        Total: <strong>${total.toFixed(2)}</strong>
      </p>
      <button onClick={clear}>Vaciar carrito</button>
    </section>
  );
}
