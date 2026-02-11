import { useState } from "react";

export default function Admin({ productos, setProductos }) {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [imagen, setImagen] = useState("");

  function agregarProducto() {
    const nuevo = {
      id: Date.now(),
      nombre,
      precio,
      imagen
    };

    setProductos([...productos, nuevo]);
    setNombre("");
    setPrecio("");
    setImagen("");
  }

  function eliminar(id) {
    setProductos(productos.filter(p => p.id !== id));
  }

  return (
    <div>
      <h1>🔐 Panel Admin</h1>

      <h2>Agregar producto</h2>
      <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} />
      <input placeholder="Precio" value={precio} onChange={e => setPrecio(e.target.value)} />
      <input placeholder="URL Imagen" value={imagen} onChange={e => setImagen(e.target.value)} />
      <button onClick={agregarProducto}>Agregar</button>

      <h2>Productos actuales</h2>
      {productos.map(p => (
        <div key={p.id}>
          {p.nombre} - ${p.precio}
          <button onClick={() => eliminar(p.id)}>❌</button>
        </div>
      ))}
    </div>
  );
}
