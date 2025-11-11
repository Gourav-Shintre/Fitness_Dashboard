import { Card, CardContent } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", Workout: 30, Calories: 50, Steps: 70 },
  { day: "Tue", Workout: 60, Calories: 40, Steps: 50 },
  { day: "Wed", Workout: 80, Calories: 70, Steps: 60 },
  { day: "Thu", Workout: 90, Calories: 60, Steps: 80 },
  { day: "Fri", Workout: 50, Calories: 80, Steps: 90 },
  { day: "Sat", Workout: 40, Calories: 30, Steps: 60 },
  { day: "Sun", Workout: 60, Calories: 50, Steps: 70 },
];

export default function GoalProgressChart() {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-gray-800">Goal Progress</h3>
          <select className="border rounded-lg text-sm px-2 py-1 focus:outline-none">
            <option>Weekly</option>
            <option>Monthly</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="Workout" fill="#06b6d4" />
            <Bar dataKey="Calories" fill="#f97316" />
            <Bar dataKey="Steps" fill="#a855f7" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
