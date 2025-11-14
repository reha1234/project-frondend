import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
      <h2 className="text-2xl font-title font-semibold mb-4">Home</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <Card key={post.id} className="shadow-sm hover:shadow-md transition">
            <CardContent className="p-4">
              <h3 className="text-xl font-bold mb-2">{post.title}</h3>
              <p className="text-gray-600 mb-4">{post.summary}</p>
              <Link to={`/post/${post.id}`}>
                <Button variant="default">Baca Selengkapnya</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
