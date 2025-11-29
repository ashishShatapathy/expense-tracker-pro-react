import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const ExpenseForm = ({ addExpense, editData }) => {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (editData) {
      setAmount(editData.amount);
      setCategory(editData.category);
      setDate(editData.date);
      setNote(editData.note || "");
    } else {
      setAmount("");
      setCategory("Food");
      setDate("");
      setNote("");
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || !date) return;

    const newExpense = {
      id: editData ? editData.id : uuidv4(),
      amount: Number(amount),
      category,
      date,
      note
    };

    addExpense(newExpense);
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>{editData ? "Edit Expense" : "Add Expense"}</h2>

      <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Food</option>
        <option>Transport</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Entertainment</option>
        <option>Other</option>
      </select>

      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />

      <input type="text" placeholder="Note (Optional)" value={note} onChange={(e) => setNote(e.target.value)} />

      <button type="submit">{editData ? "Update" : "Add"}</button>
    </form>
  );
};

export default ExpenseForm;
