import React, { useState, useContext, useMemo, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Analytics from "./components/Analytics";
import MonthlyChart from "./components/MonthlyChart";
import ThemeToggle from "./components/ThemeToggle";
import FilterByDate from "./components/FilterByDate";
import ExportButtons from "./components/ExportButtons";
import Login from "./components/Login";
import { ThemeContext } from "./context/ThemeContext";
import sampleData from "./sampleData";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editData, setEditData] = useState(null);
  const [filterRange, setFilterRange] = useState({ from: "", to: "" });
  const [userName, setUserName] = useState("");
  const [userNumber, setUserNumber] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    const storedName = localStorage.getItem("userFullName");
    const storedNumber = localStorage.getItem("userNumber");
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";

    if (loggedIn && storedName && storedNumber) {
      setUserName(storedName);
      setUserNumber(storedNumber);
      setIsLoggedIn(true);

      // Load user-specific expenses
      const userExpenses = localStorage.getItem(`expenses_${storedNumber}`);
      if (userExpenses) {
        setExpenses(JSON.parse(userExpenses));
      } else {
        setExpenses(sampleData);
        localStorage.setItem(`expenses_${storedNumber}`, JSON.stringify(sampleData));
      }
    }
  }, []);

  const handleLogin = (name, number) => {
    setUserName(name);
    setUserNumber(number);
    setIsLoggedIn(true);
    localStorage.setItem("userFullName", name);
    localStorage.setItem("userNumber", number);
    localStorage.setItem("isLoggedIn", "true");

    // Load or initialize user-specific expenses
    const userExpenses = localStorage.getItem(`expenses_${number}`);
    if (userExpenses) {
      setExpenses(JSON.parse(userExpenses));
    } else {
      setExpenses(sampleData);
      localStorage.setItem(`expenses_${number}`, JSON.stringify(sampleData));
    }
  };

  const addExpense = (expense) => {
    if (editData) {
      setExpenses(prev => prev.map(e => (e.id === expense.id ? expense : e)));
      setEditData(null);
    } else {
      setExpenses(prev => [...prev, expense]);
    }
    // Save to localStorage for current user
    if (userNumber) {
      const updatedExpenses = editData
        ? expenses.map(e => (e.id === expense.id ? expense : e))
        : [...expenses, expense];
      localStorage.setItem(`expenses_${userNumber}`, JSON.stringify(updatedExpenses));
    }
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
    // Save to localStorage for current user
    if (userNumber) {
      const updatedExpenses = expenses.filter(e => e.id !== id);
      localStorage.setItem(`expenses_${userNumber}`, JSON.stringify(updatedExpenses));
    }
  };

  const editExpense = (expense) => setEditData(expense);

  const filteredExpenses = useMemo(() => {
    const { from, to } = filterRange;
    if (!from && !to) return expenses;

    const fromT = from ? new Date(from) : null;
    const toT = to ? new Date(to) : null;

    return expenses.filter(e => {
      const d = new Date(e.date);
      if (fromT && d < fromT) return false;
      if (toT && d > toT) return false;
      return true;
    });
  }, [expenses, filterRange]);

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className={theme === "dark" ? "app-root dark" : "app-root light"}>
      <header className="app-header">
        <h1>Expense Tracker Pro</h1>
        <div className="header-right">
          {userName && <span className="user-name">Welcome, {userName}!</span>}
          <ThemeToggle />
        </div>
      </header>

      {!userName && (
        <div className="name-input-section">
          <div className="name-input-container">
            <h3>Please enter your full name to continue</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const name = e.target.fullName.value.trim();
              if (name) {
                handleSaveName(name);
              }
            }}>
              <div className="form-group">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  required
                />
                <button type="submit" className="submit-btn">Save Name</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {userName && (
        <main>
          <section className="left-col">
            <ExpenseForm addExpense={addExpense} editData={editData} />
            <FilterByDate filterRange={filterRange} setFilterRange={setFilterRange} />
            <ExportButtons expenses={filteredExpenses} />
          </section>

          <section className="right-col">
            <Analytics expenses={filteredExpenses} />
            <MonthlyChart expenses={filteredExpenses} />
            <ExpenseList expenses={filteredExpenses} deleteExpense={deleteExpense} editExpense={editExpense} />
          </section>
        </main>
      )}

      <footer className="app-footer">Created with ❤️ — Expense Tracker Pro</footer>
    </div>
  );
}

export default App;
