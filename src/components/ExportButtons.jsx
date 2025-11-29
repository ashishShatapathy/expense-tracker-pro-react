import React from "react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import { autoTable } from "jspdf-autotable";

const ExportButtons = ({ expenses }) => {
  const exportExcel = () => {
    const sheetData = [
      ["Amount", "Category", "Date", "Note"],
      ...expenses.map((e) => [e.amount, e.category, e.date, e.note])
    ];

    const ws = XLSX.utils.aoa_to_sheet(sheetData);
    const wb = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(wb, ws, "Expenses");
    XLSX.writeFile(wb, "expenses.xlsx");
  };

  const exportPDF = () => {
    try {
      const doc = new jsPDF();
      doc.text("Expense Report", 14, 20);

      autoTable(doc, {
        head: [["Amount", "Category", "Date", "Note"]],
        body: expenses.map((e) => [e.amount, e.category, e.date, e.note]),
        startY: 30
      });

      doc.save("expenses.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Check console for details.");
    }
  };

  return (
    <div className="export-buttons">
      <h3>Export</h3>
      <button onClick={exportExcel}>Excel</button>
      <button onClick={exportPDF}>PDF</button>
    </div>
  );
};

export default ExportButtons;
