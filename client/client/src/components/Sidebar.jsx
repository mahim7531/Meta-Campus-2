import { Link } from "react-router-dom";
import { FaHome, FaUsers, FaBuilding } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="w-64 bg-slate-900 text-white h-screen fixed top-0 left-0">

      <div className="p-5 text-2xl font-bold border-b border-slate-700">
        MetaCampus
      </div>

      <nav className="p-4 space-y-3">
        <Link to="/dashboard" className="flex items-center gap-3 p-2 hover:bg-slate-700 rounded block">
          <FaHome /> Dashboard
        </Link>
        <Link to="/students" className="flex items-center gap-3 p-2 hover:bg-slate-700 rounded block">
          <FaUsers /> Students
        </Link>
        <Link to="/buildings" className="flex items-center gap-3 p-2 hover:bg-slate-700 rounded block">
          <FaBuilding /> Buildings
        </Link>
      </nav>

    </div>
  );
}