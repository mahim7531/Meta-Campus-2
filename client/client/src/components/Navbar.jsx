export default function Navbar() {
  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">

      <h1 className="font-bold text-xl">
        MetaCampus Dashboard
      </h1>

      <button className="bg-cyan-500 text-white px-4 py-2 rounded">
        Admin
      </button>

    </div>
  );
}