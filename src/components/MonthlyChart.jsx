import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const MonthlyChart = ({ expenses }) => {
  const grouped = {};

  expenses.forEach((e) => {
    const d = new Date(e.date);
    const key = d.toLocaleString("default", { month: "short", year: "numeric" });
    grouped[key] = (grouped[key] || 0) + Number(e.amount);
  });

  const data = Object.keys(grouped).map((k) => ({
    month: k,
    amount: grouped[k]
  }));

  return (
    <div className="monthly-chart">
      <h2>Monthly Graph</h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" stroke="blue" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlyChart;
