import React from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

function ExpenseChart({ expenses }) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May"];

  const data = {
    labels: months,
    datasets: [
      {
        label: "Monthly Expenses",
        data: months.map(() =>
          expenses.reduce((sum, e) => sum + e.amount, 0)
        ),
      },
    ],
  };

  return <Bar data={data} />;
}

export default ExpenseChart;