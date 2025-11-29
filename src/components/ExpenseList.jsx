import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const ExpenseList = ({ expenses, deleteExpense, editExpense }) => {
  return (
    <div className="expense-list">
      <h2>Expenses</h2>

      <AnimatePresence>
        {expenses.map((exp) => (
          <motion.div
            key={exp.id}
            className="expense-card"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
          >
            <div>
              <h3>₹{exp.amount}</h3>
              <p>{exp.category} • {exp.date}</p>
              <p className="note">{exp.note}</p>
            </div>

            <div className="card-actions">
              <button onClick={() => editExpense(exp)}>Edit</button>
              <button onClick={() => deleteExpense(exp.id)}>Delete</button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ExpenseList;
