import {
 FaHome,
 FaUsers,
 FaBuilding
} from "react-icons/fa";

export default function Sidebar() {
 return (
  <div className="w-64 bg-slate-900 text-white h-screen fixed">

   <div className="p-5 text-2xl font-bold">
     MetaCampus
   </div>

   <ul className="space-y-4 p-4">

    <li className="flex items-center gap-3 hover:text-cyan-400 cursor-pointer">
      <FaHome />
      Dashboard
    </li>

    <li className="flex items-center gap-3 hover:text-cyan-400 cursor-pointer">
      <FaUsers />
      Students
    </li>

    <li className="flex items-center gap-3 hover:text-cyan-400 cursor-pointer">
      <FaBuilding />
      Buildings
    </li>

   </ul>

  </div>
 );
}