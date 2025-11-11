import { Bell, Settings, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="flex justify-between items-center border-b pb-4">
      <div>
        <p className="text-sm text-gray-500">Good Morning</p>
        <h2 className="text-lg font-semibold text-gray-800">Welcome Back!</h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search"
            className="pl-10 pr-4 py-2 border rounded-full text-sm w-96 outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
        <Bell className="text-gray-500 cursor-pointer" size={20} />
        <Settings className="text-gray-500 cursor-pointer" size={20} />
        <img
          src="https://randomuser.me/api/portraits/women/65.jpg"
          alt="profile"
          className="w-10 h-10 rounded-full object-cover"
        />
      </div>
    </header>
  );
}
