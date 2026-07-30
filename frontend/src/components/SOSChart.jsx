import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

function SOSChart({ stats = {} }) {
console.log("Total Users:", stats.totalUsers);
console.log("Active SOS:", stats.activeSOS);
console.log("Resolved SOS:", stats.resolvedSOS);
console.log("Total Contacts:", stats.totalContacts);
  // Pie Chart Data
const pieData = [
  {
    name: "Active",
    value: 5,
  },
  {
    name: "Resolved",
    value: 3,
  },
];
  // Demo Line Chart Data
  const trendData = [
    { day: "Mon", sos: 2 },
    { day: "Tue", sos: 5 },
    { day: "Wed", sos: 3 },
    { day: "Thu", sos: 7 },
    { day: "Fri", sos: 4 },
    { day: "Sat", sos: 6 },
    { day: "Sun", sos: 2 },
  ];

  const COLORS = ["#ef4444", "#22c55e"];

  return (
    <div className="grid md:grid-cols-2 gap-6 mt-8">

      {/* Pie Chart */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-5">
          Active vs Resolved
        </h2>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
           <Pie
  data={pieData}
  cx="50%"
  cy="50%"
  innerRadius={40}
  outerRadius={100}
  fill="#8884d8"
  dataKey="value"
  isAnimationActive={false}
>
  {pieData.map((entry, index) => (
    <Cell key={index} fill={COLORS[index]} />
  ))}
</Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Line Chart */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-xl font-bold mb-5">
          Weekly SOS Trend
        </h2>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="day" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="sos"
                stroke="#2563eb"
                strokeWidth={3}
              />

            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}

export default SOSChart;