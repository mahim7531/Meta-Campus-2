export default function StatCard({
 title,
 value
}) {
 return (
  <div className="bg-white p-5 rounded-xl shadow">

   <h3 className="text-gray-500">
      {title}
   </h3>

   <h2 className="text-3xl font-bold">
      {value}
   </h2>

  </div>
 );
}