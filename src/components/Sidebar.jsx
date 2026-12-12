import React from "react";

const menuItems = [
  { id: "schedule", icon: "▦", label: "Расписание" },
  { id: "tasks", icon: "✓", label: "Мои задачи" },
  { id: "subjects", icon: "▤", label: "Предметы" },
  { id: "statistics", icon: "▥", label: "Статистика" },
];

export default function Sidebar({ activeSection, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">S</div>
        <span>StudyPlan</span>
      </div>

      <div className="sidebar-caption">МЕНЮ</div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${
              activeSection === item.id ? "active" : ""
            }`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="profile-avatar">Т</div>
        <div>
          <strong>Студент</strong>
          <span>Учебный профиль</span>
        </div>
      </div>
    </aside>
  );
}
