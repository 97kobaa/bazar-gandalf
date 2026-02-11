import { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";

const WHATSAPP_NUMBER = "56957519168";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [openCart, setOpenCart] = useState(false);
  const [admin, setAdmin] = useState(false);
  const [password, setPassword] = useState("");

  // ===================== CARGAR PRODUCTOS =====================
  const loadProducts = async () => {
    const querySnapshot = await getDocs(collection(db, "products"));
    const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // ===================== CARRITO LOCAL =====================
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ===================== CARRITO =====================
  const addToCart = (p) => {
    setCart((prev) => {
      const found = prev.find((x) => x.id === p.id);
      if (found) return prev.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { ...p, qty: 1 }];
    });
  };

  const total = cart.reduce((s, p) => s + p.price * p.qty, 0);

  // ===================== ADMIN LOGIN =====================
  const loginAdmin = () => {
    if (password === "gandalf123") setAdmin(true);
    else alert("Contraseña incorrecta");
  };

  // ===================== AGREGAR PRODUCTO =====================
  const addProduct = async () => {
    const name = prompt("Nombre");
    const price = Number(prompt("Precio"));
    const image = prompt("URL imagen");
    const category = prompt("Categoria");

    await addDoc(collection(db, "products"), { name, price, image, category });
    loadProducts();
  };

  const whatsappMessage = encodeURIComponent(
    `Hola quiero comprar: ${cart.map((p) => `${p.name} x${p.qty}`).join(", ")} Total: $${total}`
  );
  console.log(products);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* BANNER GANDALF */}
      <div className="relative h-80 bg-black text-white flex items-center justify-center">
        <img src="/gandalf-banner.png" className="absolute w-full h-full object-cover opacity-50" />
        <h1 className="relative text-5xl font-extrabold">🐱 Bazar de Gandalf</h1>
      </div>

      {/* PRODUCTOS */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded-xl shadow">
            <img src={p.image} className="h-40 w-full object-cover rounded" />
            <h2 className="text-xl font-bold">{p.name}</h2>
            <p>${p.price}</p>
            <button onClick={() => addToCart(p)} className="bg-black text-white px-3 py-2 rounded mt-2">
              Agregar
            </button>
          </div>
        ))}
      </div>

      {/* BOTÓN CARRITO */}
      <button onClick={() => setOpenCart(true)} className="fixed bottom-5 right-5 bg-black text-white p-4 rounded-full">
        🛒
      </button>

      {/* CARRITO */}
      {openCart && (
        <div className="fixed inset-0 bg-black/50 flex justify-end">
          <div className="bg-white w-96 p-4">
            <button onClick={() => setOpenCart(false)}>Cerrar</button>

            {cart.map((p) => (
              <div key={p.id}>{p.name} x{p.qty}</div>
            ))}

            <p>Total: ${total}</p>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
              target="_blank"
              className="bg-green-500 text-white p-2 block mt-2"
            >
              Comprar por WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* LOGIN ADMIN */}
      {!admin && (
        <div className="fixed bottom-5 left-5 bg-white p-3 shadow rounded">
          <input type="password" placeholder="Admin pass" onChange={(e) => setPassword(e.target.value)} className="border p-1" />
          <button onClick={loginAdmin} className="bg-purple-600 text-white px-2 ml-2">Login</button>
        </div>
      )}

      {/* PANEL ADMIN */}
      {admin && (
        <div className="fixed bottom-5 left-5 bg-white p-4 shadow-xl rounded">
          <h3>Admin Panel</h3>
          <button onClick={addProduct} className="bg-purple-600 text-white px-3 py-2 mt-2">
            Agregar Producto
          </button>
        </div>
      )}
    </div>
  );
}
