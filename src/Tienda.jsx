export default function Tienda({ productos }) {
  return (
    <div className="tienda">
      <h1>🐱 Bazar de Gandalf</h1>

      <div className="productos">
        {productos.map(p => (
          <div key={p.id} className="card">
            <img src={p.imagen} width="150" />
            <h3>{p.nombre}</h3>
            <p>${p.precio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
