import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import GoalProgressChart from "../components/GoalProgressChart";
import { Dumbbell, Flame, Footprints } from "lucide-react";
import DailyActivityCard from "@/components/DailyActivityCard";

export default function Dashboard() {
  const schedule = [
    {
      day: "Monday",
      task: "Stretch",
      time: "08:00 AM",
      info: "20 Sets",
      image:
        "https://unsplash.com/photos/silhouette-photography-of-woman-doing-yoga-F2qh3yjz6Jk",
    },
    {
      day: "Tuesday",
      task: "Back Stretch",
      time: "08:00 AM",
      info: "10 Rounds",
      image:
        "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=100&q=80",
    },
    {
      day: "Wednesday",
      task: "Yoga",
      time: "08:00 AM",
      info: "20 Min",
      image:
        "https://images.unsplash.com/photo-1599058917212-d750089bc07a?auto=format&fit=crop&w=100&q=80",
    },
  ];

  const goals = [
    {
      title: "ABS & Stretch",
      date: "Saturday, April 14 | 08:00 AM",
      info: "30 Min/day",
    },
    {
      title: "Push Up",
      date: "Sunday, April 15 | 08:00 AM",
      info: "50 Sets/day",
    },
  ];

  const foodData = [
    {
      food: "Burrito",
      meal: "Pizza Burger",
      calories: "Receiving",
      priorities: "01:00 AM",
      carbs: "20 gm",
    },
    {
      food: "Burger",
      meal: "Pizza Burger",
      calories: "Receiving",
      priorities: "01:00 AM",
      carbs: "20 gm",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-6 overflow-auto">
        <Header />

        {/* Main Grid Layout: Left Content + Right Sidebar */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* LEFT SECTION */}
          <div className="xl:col-span-2 space-y-6">
            {/* Daily Activity Section */}
            <DailyActivityCard />

            {/* Stat Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              <StatCard
                icon={Dumbbell}
                title="Workout"
                value="4 hrs"
                color="cyan"
              />
              <StatCard
                icon={Flame}
                title="Calories"
                value="1800 kcal"
                color="orange"
              />
              <StatCard
                icon={Footprints}
                title="Steps"
                value="2200 steps"
                color="purple"
              />
            </div>

            {/* Goal Progress Chart */}
            <GoalProgressChart />

            {/* Food Table */}
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100 text-gray-600 text-sm">
                      <th className="p-3 text-left">Food</th>
                      <th className="p-3 text-left">Meal</th>
                      <th className="p-3 text-left">Calories</th>
                      <th className="p-3 text-left">Priorities</th>
                      <th className="p-3 text-left">Carbs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {foodData.map((item, idx) => (
                      <tr
                        key={idx}
                        className="border-t hover:bg-gray-50 text-gray-700"
                      >
                        <td className="p-3">{item.food}</td>
                        <td className="p-3">{item.meal}</td>
                        <td className="p-3">{item.calories}</td>
                        <td className="p-3">{item.priorities}</td>
                        <td className="p-3">{item.carbs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="space-y-6">
            {/* My Schedule */}
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-semibold">My Schedule</h2>
                <a href="#" className="text-orange-500 text-sm font-medium">
                  View All
                </a>
              </div>

              <div className="space-y-5">
                {schedule.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center bg-gray-50 rounded-xl p-3"
                  >
                    {/* Left section with image + text */}
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.task}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-medium text-start text-gray-800">
                          {item.day}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {item.task} | {item.time}
                        </p>
                      </div>
                    </div>

                    {/* Right side info */}
                    <span className="text-orange-500 font-semibold text-sm">
                      {item.info}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Goals */}
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-semibold">Goals</h2>
                <a href="#" className="text-orange-500 text-sm font-medium">
                  View All
                </a>
              </div>
              <div className="space-y-5">
                {goals.map((goal, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center bg-gray-50 rounded-xl p-3"
                  >
                    <div>
                      <h4 className="font-medium text-start text-gray-800">
                        {goal.title}
                      </h4>
                      <p className="text-sm text-start text-gray-500">
                        {goal.date}
                      </p>
                    </div>
                    <span className="text-orange-500 font-semibold text-sm">
                      {goal.info}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Promo Box */}
            <div className="bg-gradient-to-r from-purple-500 to-orange-400 text-white rounded-2xl p-10 mt-20 shadow-lg">
              <h3 className="text-lg font-semibold mb-1">
                50% off on Premium Membership
              </h3>
              <p className="text-sm mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
              <button className="bg-white text-orange-600 px-4 py-2 rounded-lg font-semibold">
                Upgrade
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
