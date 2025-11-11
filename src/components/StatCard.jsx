import React from "react";

const colorMap = {
  cyan: "bg-cyan-500",
  orange: "bg-orange-500",
  purple: "bg-purple-500",
};

export default function StatCard({ icon: Icon, title, value, color }) {
  const bgColor = colorMap[color] || "bg-gray-400";

  return (
    <div
      className={`rounded-xl p-5 flex gap-3 justify-start items-start h-40 text-white shadow-md transform transition-transform hover:scale-105 ${bgColor}`}
    >
      {/* Icon on top-left */}
      <Icon className="w-8 h-8 mb-3 opacity-90" />

      {/* Text below icon */}
      <div className="space-y-1">
        <h4 className="font-semibold text-lg">{title}</h4>
        <p className="text-sm opacity-90">{value}</p>
      </div>
    </div>
  );
}
