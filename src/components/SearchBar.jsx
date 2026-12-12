import React from "react";

export default function SearchBar({
  search,
  setSearch,
  subject,
  setSubject,
  subjects,
}) {
  return (
    <div className="search-bar">
      <div className="search-input-wrap">
        <span>⌕</span>
        <input
          type="text"
          placeholder="Поиск занятий..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <select
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      >
        {subjects.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}
