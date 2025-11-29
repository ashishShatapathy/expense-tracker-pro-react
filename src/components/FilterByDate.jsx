import React from "react";

const FilterByDate = ({ filterRange, setFilterRange }) => {
  const change = (e) => {
    const { name, value } = e.target;
    setFilterRange((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="filter-box">
      <h3>Filter by Date</h3>

      <input type="date" name="from" value={filterRange.from} onChange={change} />
      <input type="date" name="to" value={filterRange.to} onChange={change} />

      <button onClick={() => setFilterRange({ from: "", to: "" })}>Clear</button>
    </div>
  );
};

export default FilterByDate;
