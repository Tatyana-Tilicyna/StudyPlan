import React from "react";

const tabs = ["Сегодня", "Завтра", "Неделя", "Месяц"];

export default function ScheduleTabs({ activeTab, setActiveTab }) {
  return (
    <div className="schedule-tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={activeTab === tab ? "tab active" : "tab"}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
