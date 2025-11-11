import React from "react";

export default function ScheduleCard() {
  const schedule = [
    { day: "Monday", title: "Stretch", time: "08:00", info: "20 Sets" },
    { day: "Tuesday", title: "Back Stretch", time: "08:00", info: "10 Round" },
    { day: "Wednesday", title: "Yoga", time: "08:00", info: "20 min" },
  ];

  const goals = [
    { title: "ABS & Stretch", info: "30 Min/day", date: "Saturday, April 14 | 08:00 AM" },
    { title: "Push Up", info: "50 Sets/day", date: "Sunday, April 15 | 08:00 AM" },
  ];

  return (
    <div className="space-y-6">
      {/* My Schedule */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-gray-700">My Schedule</h3>
          <button className="text-orange-500 text-sm font-medium">View All</button>
        </div>
        <div className="space-y-3">
          {schedule.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-lg p-3 shadow-sm flex justify-between items-center"
            >
              <div>
                <h4 className="font-medium text-gray-800">{item.day}</h4>
                <p className="text-sm text-gray-500">{item.title} at {item.time}</p>
              </div>
              <span className="bg-orange-100 text-orange-500 text-xs font-semibold px-3 py-1 rounded-full">
                {item.info}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Goals */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-gray-700">Goals</h3>
          <button className="text-orange-500 text-sm font-medium">View All</button>
        </div>
        <div className="space-y-3">
          {goals.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-lg p-3 shadow-sm flex justify-between items-center"
            >
              <div>
                <h4 className="font-medium text-gray-800">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.date}</p>
              </div>
              <span className="bg-orange-100 text-orange-500 text-xs font-semibold px-3 py-1 rounded-full">
                {item.info}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
