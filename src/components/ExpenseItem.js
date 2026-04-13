import React from "react";

function ExpenseItem({ expense, deleteExpense }) {
  return (
    <li>
  <span>{expense.title}</span>
  <strong>₹{expense.amount}</strong>
  <button onClick={() => deleteExpense(expense.id)}>✖</button>
</li>
  );
}

export default ExpenseItem;