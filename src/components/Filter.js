import React from "react";

function Filter({ title, rating, onTitleChange, onRatingChange }) {
  return (
    <div className="filter">
      <label>
        Title
        <input
          type="text"
          placeholder="Search a title"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </label>
      <label>
        Minimum rating
        <select
          value={rating}
          onChange={(e) => onRatingChange(Number(e.target.value))}
        >
          <option value={0}>All</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export default Filter;
