import React from "react";

export default function DailyActivityCard() {
  return (
    <div className="relative bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl p-6 flex shadow-md">
      <div className="max-w-md space-y-2">
        <h2 className="text-xl font-semibold">Track Your Daily Activities</h2>
        <p className="text-sm opacity-90">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem
          ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>
      <img
        src="https://cdn-icons-png.flaticon.com/512/2964/2964514.png"
        alt="Workout"
        className="w-90 h-40 object-contain opacity-90"
      />
    </div>
  );
}
