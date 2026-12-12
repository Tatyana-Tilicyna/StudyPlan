import React from "react";

export default function Calendar({ selectedDate, setSelectedDate, classes }) {
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (firstDay + 6) % 7;

  const monthName = new Intl.DateTimeFormat("ru-RU", {
    month: "long",
    year: "numeric",
  }).format(selectedDate);

  const changeMonth = (step) => {
    setSelectedDate(new Date(year, month + step, 1));
  };

  const isSameDay = (a, b) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  return (
    <div className="calendar-card">
      <div className="calendar-heading">
        <h3>Календарь</h3>
        <div className="calendar-controls">
          <button onClick={() => changeMonth(-1)}>‹</button>
          <button onClick={() => changeMonth(1)}>›</button>
        </div>
      </div>

      <div className="calendar-month">{monthName}</div>

      <div className="calendar-grid">
        {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => (
          <span className="calendar-weekday" key={day}>{day}</span>
        ))}

        {Array.from({ length: offset }, (_, i) => (
          <span key={`empty-${i}`} />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const date = new Date(year, month, day);
          const hasClass = classes.some(
            (item) =>
              item.date ===
              `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
          );

          return (
            <button
              key={day}
              className={`calendar-day ${
                isSameDay(date, selectedDate) ? "selected" : ""
              } ${hasClass ? "has-class" : ""}`}
              onClick={() => setSelectedDate(date)}
            >
              {day}
              {hasClass && <span className="calendar-dot" />}
            </button>
          );
        })}
      </div>

      <div className="calendar-legend">
        <span className="legend-dot" /> Есть занятия
      </div>
    </div>
  );
}
