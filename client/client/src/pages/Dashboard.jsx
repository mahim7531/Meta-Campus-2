import StatCard from "../components/StatCard";

export default function Dashboard() {
 return (
  <div>
    <div className="mb-6">
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <p className="text-gray-600 mt-1">Overview of campus metrics and activity.</p>
    </div>

    <div className="grid md:grid-cols-4 gap-4">
      <StatCard title="Students" value="2450" />
      <StatCard title="Faculty" value="210" />
      <StatCard title="Buildings" value="12" />
      <StatCard title="Energy" value="72%" />
    </div>
  </div>
 );
}
