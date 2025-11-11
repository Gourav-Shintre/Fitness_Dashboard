import {
  LayoutDashboard,
  Dumbbell,
  Apple,
  Target,
  Calendar,
  BarChart2,
  HelpCircle,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const menu = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Workout", icon: Dumbbell },
    { name: "Diet Plan", icon: Apple },
    { name: "Goals", icon: Target },
    { name: "My Schedule", icon: Calendar },
    { name: "Progress", icon: BarChart2 },
  ];

  return (
    <aside className="w-64 bg-white border-r flex flex-col justify-between p-4">
      {/* Top section */}
      <div>
        {/* Logo + Title */}
        <div className="flex items-center gap-2 mb-8">
          <Dumbbell className="w-6 h-6 text-orange-500" />
          <h2 className="text-2xl font-bold text-orange-500">Fitness</h2>
        </div>

        {/* Menu */}
        <nav className="space-y-2">
          {menu.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`flex items-center gap-3 w-full text-left px-3 py-2 rounded-lg transition ${
                name === "Overview"
                  ? "bg-orange-500 text-white"
                  : "text-gray-700 hover:bg-orange-100"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="space-y-3">
        {/* Help Button */}
        <button className="flex items-center gap-2 text-gray-600 hover:text-orange-500 transition">
          <HelpCircle className="w-5 h-5" />
          Help
        </button>

        <hr />

        {/* Logout Button */}
        <button className="flex items-center gap-2 text-gray-600 hover:text-orange-500 transition">
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
