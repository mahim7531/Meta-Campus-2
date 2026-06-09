export default function Navbar() {
 return (
  <div className="bg-white shadow p-4 flex justify-between">

   <h2 className="font-bold text-xl">
      Dashboard
   </h2>

   <button
    className="bg-cyan-500 px-4 py-2 text-white rounded"
   >
      Admin
   </button>

  </div>
 );
}