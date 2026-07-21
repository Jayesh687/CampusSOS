import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#ef4444", "#22c55e"];

function SOSChart({ active = 0, resolved = 0 }) {
  const data = [
    { name: "Active", value: Number(active) },
    { name: "Resolved", value: Number(resolved) },
  ];

  const hasData = active > 0 || resolved > 0;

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
    <div
      className="w-full"
      style={{ width: "100%", height: 350 }}
    >
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SOSChart;