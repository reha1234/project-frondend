import { Link } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "../component/ui/card";

const products = [
  {
    id: 1,
    name: "Laptop Gaming",
    price: 15000000,
    image: "https://via.placeholder.com/300",
  },
  {
    id: 2,
    name: "Headset RGB",
    price: 350000,
    image: "https://via.placeholder.com/300",
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    price: 800000,
    image: "https://via.placeholder.com/300",
  },
];

export default function Products() {
  return (
    <>
      <h2 className="text-3xl font-bold mb-6">Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <Link key={p.id} to={`/products/${p.id}`}>
            <Card className="hover:-translate-y-1 overflow-hidden p-0">
              <img src={p.image} className="w-full h-48 object-cover" />

              <div className="p-4">
                <CardHeader className="p-0">
                  <CardTitle>{p.name}</CardTitle>
                </CardHeader>

                <CardContent className="p-0">
                  Rp {p.price.toLocaleString()}
                </CardContent>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
