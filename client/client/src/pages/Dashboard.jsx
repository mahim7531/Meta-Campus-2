import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

export default function Dashboard() {
 return (
  <div className="bg-slate-100 min-h-screen">

   <Sidebar />

   <div className="ml-64">

    <Navbar />

    <div className="p-6">

      <div className="grid md:grid-cols-4 gap-4">

       <StatCard
        title="Students"
        value="2450"
       />

       <StatCard
        title="Faculty"
        value="210"
       />

       <StatCard
        title="Buildings"
        value="12"
       />

       <StatCard
        title="Energy"
        value="72%"
       />

      </div>

    </div>

   </div>

  </div>
 );
}