import { useState } from "react";
import "./App.css";

const productos = [
  { id: 1, nombre: "Perfume Natura", precio: 15000, imagen: "/img/natura.png" },
  { id: 2, nombre: "Crema Avon", precio: 8000, imagen: "/img/Avon.png" },
  { id: 3, nombre: "Perfume Cyzone", precio: 12000, imagen: "/img/cyzone.jpg" },
];

export default function App() {
  const [carrito, setCarrito] = useState([]);
  const numeroWhatsApp = "56957519168"; // TU NUMERO SIN +

  const agregar = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const total = carrito.reduce((sum, p) => sum + p.precio, 0);

  const mensaje = carrito
    .map((p) => `- ${p.nombre} $${p.precio}`)
    .join("\n");

  const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
    "Hola, quiero comprar:\n" + mensaje + "\nTotal: $" + total
  )}`;

  return (
    <div className="tienda">
      <h1>🐱 Bazar de Gandalf</h1>

      <h2>Productos</h2>
      <div className="productos">
        {productos.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.imagen} />
            <h3>{p.nombre}</h3>
            <p>${p.precio}</p>
            <button onClick={() => agregar(p)}>Agregar al carrito</button>
          </div>
        ))}
      </div>

      <h2>🛒 Carrito</h2>
      <div className="carrito">
        {carrito.map((p, i) => (
          <p key={i}>{p.nombre} - ${p.precio}</p>
        ))}
        <h3>Total: ${total}</h3>

        {carrito.length > 0 && (
          <a href={url} target="_blank">
            <button className="comprar">Finalizar pedido por WhatsApp</button>
          </a>
        )}
      </div>
    </div>
  );
}
