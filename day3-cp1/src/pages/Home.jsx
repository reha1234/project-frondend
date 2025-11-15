import { Card, CardContent } from "../component/ui/card";
import { Button } from "../component/ui/button";
import { Link } from "react-router-dom";

const posts = [
  {
    id: 1,
    title: "Belajar React Router",
    summary: "Mengenal dasar routing di React",
  },
  { id: 2, title: "Tailwind CSS", summary: "Styling cepat dan efisien" },
];

export default function Home() {
  return (
    <div>
      <h2 className="text-3xl font-title font-semibold mb-6">Home</h2>

      {/* Grid responsif yang otomatis isi layar */}
      <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
        {posts.map((post) => (
          <Card
            key={post.id}
            className="shadow-sm hover:shadow-md transition bg-white"
          >
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">{post.title}</h3>

              <p className="text-gray-600 mb-4">{post.summary}</p>

              <Link to={`/post/${post.id}`}>
                <Button className="w-full">Baca Selengkapnya</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
