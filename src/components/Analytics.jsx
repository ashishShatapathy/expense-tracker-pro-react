import React from "react";

const Analytics = ({ expenses }) => {
  const totals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
    return acc;
  }, {});

  return (
    <div className="analytics">
      <h2>Category-wise Analytics</h2>

      {Object.keys(totals).map((cat) => (
        <div key={cat} className="analytics-item">
          <strong>{cat}</strong> — ₹{totals[cat]}
        </div>
      ))}
    </div>
  );
};

export default Analytics;
