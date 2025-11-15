import { useParams } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Laptop Gaming",
    price: 15000000,
    desc: "Laptop gaming kencang untuk kerja dan bermain.",
    image: "https://via.placeholder.com/600",
  },
  {
    id: 2,
    name: "Headset RGB",
    price: 350000,
    desc: "Headset dengan LED warna-warni dan bass kuat.",
    image: "https://via.placeholder.com/600",
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    price: 800000,
    desc: "Keyboard mechanical tactile switch yang nyaman.",
    image: "https://via.placeholder.com/600",
  },
];

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p>Produk tidak ditemukan.</p>;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <img
        src={product.image}
        className="w-full h-72 object-cover rounded-lg"
      />

      <h2 className="text-3xl font-bold mt-6">{product.name}</h2>
      <p className="text-gray-600 mt-2">Rp {product.price.toLocaleString()}</p>

      <p className="mt-4 text-lg">{product.desc}</p>
    </div>
  );
}
