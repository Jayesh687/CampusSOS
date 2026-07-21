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
    {
      name: "Active",
      value: Number(active),
    },
    {
      name: "Resolved",
      value: Number(resolved),
    },
  ];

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