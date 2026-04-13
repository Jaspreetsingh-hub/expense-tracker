import React, { useState, useEffect } from "react";
import "./App.css";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseChart from "./components/ExpenseChart";
import Login from "./Login";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("authUser"))?.email || null
  );
  const [isOpen, setIsOpen] = useState(true);

  // Load saved expenses
  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses"));
    if (savedExpenses) {
      setExpenses(savedExpenses);
    }
  }, []);

  // Save expenses
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses((prev) => [expense, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredExpenses =
    selectedCategory === "All"
      ? expenses
      : expenses.filter((e) => e.category === selectedCategory);

  const total = filteredExpenses.reduce(
    (acc, item) => acc + Number(item.amount),
    0
  );

  if (!user) {
    return <Login setUser={setUser} />;
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      {/* Sidebar */}
      <div className={isOpen ? "sidebar open" : "sidebar"}>
        <div className="toggle" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </div>

        <h2 className="logo">{isOpen ? "💰 Tracker" : "💰"}</h2>

        <ul className="menu">
          <li className="active">📊 {isOpen && "Dashboard"}</li>
          <li>📈 {isOpen && "Analytics"}</li>
          <li>⚙️ {isOpen && "Settings"}</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main">
        <h1>Expense Dashboard</h1>

        <button
          onClick={() => {
            localStorage.removeItem("authUser");
            setUser(null);
          }}
        >
          Logout
        </button>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </button>

        <ExpenseForm addExpense={addExpense} />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
        </select>

        <div className="dashboard">
          <div className="left">
            <div className="total">₹{total}</div>
            <ExpenseChart expenses={filteredExpenses} />
          </div>

          <div className="right">
            <ExpenseList
              expenses={filteredExpenses}
              deleteExpense={deleteExpense}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
