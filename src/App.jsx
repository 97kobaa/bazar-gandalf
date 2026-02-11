import { useState } from "react";
import "./App.css";

export default function App() {

  // PRODUCTOS (EDITABLES POR ADMIN)
  const [productos, setProductos] = useState([
    { id: 1, nombre: "Perfume Natura", precio: 15000, imagen: "/img/natura.png" },
    { id: 2, nombre: "Crema Avon", precio: 8000, imagen: "/img/avon.png" },
    { id: 3, nombre: "Perfume Cyzone", precio: 12000, imagen: "/img/cyzone.jpg" },
  ]);

  // CARRITO
  const [carrito, setCarrito] = useState([]);

  // ADMIN LOGIN
  const [admin, setAdmin] = useState(false);
  const [pass, setPass] = useState("");

  const numeroWhatsapp = "56957519168";

  // AGREGAR AL CARRITO
  const agregar = (producto) => {
    setCarrito([...carrito, producto]);
  };

  // TOTAL
  const total = carrito.reduce((sum, p) => sum + p.precio, 0);

  // MENSAJE WHATSAPP
  const mensaje = carrito.map(p => `${p.nombre} $${p.precio}`).join("\n");

  const url = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(
    "Hola, quiero comprar:\n" + mensaje + "\nTotal: $" + total
  )}`;

  // ================= PANEL ADMIN REAL ==================
  if (admin) {

    const agregarProducto = () => {
      const nombre = prompt("Nombre del producto:");
      const precio = prompt("Precio:");
      const imagen = prompt("URL imagen (ej: /img/nuevo.png)");

      if (!nombre || !precio) return;

      setProductos([
        ...productos,
        { id: Date.now(), nombre, precio: Number(precio), imagen }
      ]);
    };

    const borrarProducto = (id) => {
      setProductos(productos.filter(p => p.id !== id));
    };

    return (
      <div className="admin">
        <h1>👑 PANEL ADMIN GANDALF</h1>

        <button onClick={agregarProducto}>➕ Agregar producto</button>

        <h2>Productos</h2>
        {productos.map(p => (
          <div key={p.id}>
            {p.nombre} - ${p.precio}
            <button onClick={() => borrarProducto(p.id)}>❌</button>
          </div>
        ))}

        <button onClick={() => setAdmin(false)}>Salir</button>
      </div>
    );
  }

  // ================= TIENDA NORMAL ==================
  return (
    <div className="tienda">

      {/* BANNER */}
      <img src="/gandalf-banner.png" className="banner" />

      <h1>🐱 Bazar de Gandalf</h1>

      <h2>Productos</h2>
      <div className="productos">
        {productos.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.imagen} alt={p.nombre} />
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
            <button className="comprar">Comprar por WhatsApp</button>
          </a>
        )}
      </div>

      {/* LOGIN ADMIN */}
      <div className="login-admin">
        <input 
          type="password" 
          placeholder="Admin pass"
          onChange={(e) => setPass(e.target.value)}
        />
        <button onClick={() => pass === "GANDALF123" && setAdmin(true)}>
          Login Admin
        </button>
      </div>

    </div>
  );
}
