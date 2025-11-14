import { useParams } from "react-router-dom";

export default function PostDetail() {
  const { id } = useParams();

  return (
    <div>
      <h2 className="text-2xl font-title font-semibold mb-4">
        Post Detail #{id}
      </h2>
      <p className="text-gray-700">
        Ini adalah halaman detail untuk post dengan ID <strong>{id}</strong>.
      </p>
    </div>
  );
}
