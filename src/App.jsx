import "./App.css";

const productos = [
  {
    nombre: "Perfume Natura",
    precio: "$15.000",
    imagen: "/img/natura.png",
  },
  {
    nombre: "Crema Avon",
    precio: "$8.000",
    imagen: "/img/Avon.png",
  },
  {
    nombre: "Perfume Cyzone",
    precio: "$12.000",
    imagen: "/img/cyzone.jpg",
  },
];

export default function App() {
  const numeroWhatsApp = "56957519168"; // TU NUMERO SIN +

  return (
    <div className="tienda">
      <h1>🐱 Bazar de Gandalf</h1>
      <p>Catálogo de productos</p>

      <div className="productos">
        {productos.map((p, index) => {
          const mensaje = `Hola, estoy interesad@ en el producto ${p.nombre}`;
          const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

          return (
            <div className="card" key={index}>
              <img src={p.imagen} alt={p.nombre} />
              <h2>{p.nombre}</h2>
              <p>{p.precio}</p>
              <a href={url} target="_blank">
                <button>Comprar por WhatsApp</button>
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
