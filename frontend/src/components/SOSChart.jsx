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

const COLORS = ["#ef4444", "#22c55e"];

function SOSChart({ active = 0, resolved = 0 }) {
  const pieData = [
    { name: "Active", value: Number(active) },
    { name: "Resolved", value: Number(resolved) },
  ];

  const hasData = active > 0 || resolved > 0;
  const trendData = [
    { day: "Mon", sos: 2 },
    { day: "Tue", sos: 5 },
    { day: "Wed", sos: 3 },
    { day: "Thu", sos: 7 },
    { day: "Fri", sos: 4 },
    { day: "Sat", sos: 6 },
    { day: "Sun", sos: 2 },
  ];

  if (!hasData) {
    return (
      <div
        className="w-full flex flex-col items-center justify-center"
        style={{ width: "100%", height: 350 }}
      >
        <div className="text-7xl mb-4">📊</div>
        <h3 className="text-xl font-bold text-gray-600">No SOS Data Yet</h3>
        <p className="text-gray-400 mt-2">
          Analytics will appear here once you send your first emergency alert.
        </p>
      </div>
    );
  }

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