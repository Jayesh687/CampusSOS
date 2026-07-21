import CountUp from "react-countup";

function StatCard({
  title,
  value,
  icon,
  color,
  iconBg,
  subtitle = "Updated just now",
}) {
  return (
    <div
      className={`bg-gradient-to-br ${color} rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 p-6 text-white`}
    >
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold opacity-90">
            {title}
          </h3>

          <h1 className="text-6xl font-bold mt-3">
            <CountUp end={value} duration={1.5} />
          </h1>

          <p className="mt-3 text-sm opacity-80">
            {subtitle}
          </p>
        </div>

        <div
          className={`${iconBg} rounded-full p-5 flex items-center justify-center`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default StatCard;