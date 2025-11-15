import { useParams } from "react-router-dom";

export default function PostDetail() {
  const { id } = useParams();

  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Post Detail #{id}</h2>

      <p className="text-gray-700 leading-relaxed">
        Ini adalah halaman detail dari post dengan ID {id}. Kamu bisa
        menambahkan konten, gambar, atau markdown sesuai kebutuhan.
      </p>
    </div>
  );
}
