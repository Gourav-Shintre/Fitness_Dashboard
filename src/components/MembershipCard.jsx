import React from "react";

export default function MembershipCard() {
  return (
    <div className="bg-gradient-to-r from-purple-500 to-purple-400 text-white rounded-xl p-5 shadow-md flex items-center justify-between">
      <div>
        <h4 className="font-semibold text-lg mb-1">50% off on Premium Membership</h4>
        <p className="text-sm opacity-90">Upgrade your plan to unlock more features!</p>
      </div>
      <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100">
        Upgrade
      </button>
    </div>
  );
}
