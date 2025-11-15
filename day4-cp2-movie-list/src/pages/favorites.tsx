import { useAuth } from "../context/UseAuth";

const Favorites: React.FC = () => {
  const { logout } = useAuth();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Favorites</h1>
      <p className="mb-4">
        This is your favorites page. Only logged-in users can see this.
      </p>
      {/* Tambah logika untuk menampilkan favorit jika perlu, misal dari state atau API */}
      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Favorites;
