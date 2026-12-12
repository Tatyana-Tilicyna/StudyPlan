import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import SearchBar from "./components/SearchBar";
import ScheduleTabs from "./components/ScheduleTabs";
import AddClassButton from "./components/AddClassButton";
import Calendar from "./components/Calendar";
import { initialClasses, subjects, formatDate } from "./data/schedule";
import "./App.css";

export default function App() {
  const [classes, setClasses] = useState(initialClasses);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [activeTab, setActiveTab] = useState("Сегодня");
  const [activeSection, setActiveSection] = useState("schedule");
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("Все предметы");

  const dateKey = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

  const getPeriodDates = () => {
    const start = new Date(selectedDate);
    const end = new Date(selectedDate);

    if (activeTab === "Завтра") {
      start.setDate(start.getDate() + 1);
      end.setTime(start.getTime());
    } else if (activeTab === "Неделя") {
      const day = (start.getDay() + 6) % 7;
      start.setDate(start.getDate() - day);
      end.setDate(start.getDate() + 6);
    } else if (activeTab === "Месяц") {
      start.setDate(1);
      end.setMonth(end.getMonth() + 1, 0);
    }

    return { start, end };
  };

  const { start, end } = getPeriodDates();

  const visibleClasses = classes
    .filter((item) => {
      const itemDate = new Date(`${item.date}T12:00:00`);
      return itemDate >= new Date(`${dateKey(start)}T00:00:00`) &&
        itemDate <= new Date(`${dateKey(end)}T23:59:59`);
    })
    .filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((item) =>
      subject === "Все предметы" || item.subject === subject
    )
    .sort((a, b) => a.start.localeCompare(b.start));

  const addClass = (newClass) => {
    setClasses((prev) => [...prev, newClass]);
  };

  const changeTab = (tab) => {
  setActiveTab(tab);
  if (tab === "Сегодня" || tab === "Завтра") {
    setSelectedDate(new Date());
  }
};

  const todayCount = classes.filter(
    (item) => item.date === dateKey(new Date())
  ).length;

  return (
    <div className="app-layout">
      <Sidebar
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />

      <main className="main-content">
        <header className="top-header">
          <div>
            <div className="breadcrumb">StudyPlan / Расписание</div>
            <h1>
              {activeSection === "schedule" ? "Моё расписание" :
                activeSection === "tasks" ? "Мои задачи" :
                activeSection === "subjects" ? "Предметы" : "Статистика"}
            </h1>
            <p className="header-subtitle">
              Планируйте своё время и достигайте учебных целей
            </p>
          </div>
          <div className="header-date">
            <span>Сегодня</span>
            <strong>{formatDate(new Date())}</strong>
          </div>
        </header>

        {activeSection === "schedule" ? (
          <>
            <section className="toolbar">
              <SearchBar
                search={search}
                setSearch={setSearch}
                subject={subject}
                setSubject={setSubject}
                subjects={subjects}
              />
              <AddClassButton onAdd={addClass} />
            </section>

            <section className="stats-row">
              <div className="stat-card">
                <span className="stat-icon blue">▦</span>
                <div>
                  <span>Занятий на сегодня</span>
                  <strong>{todayCount}</strong>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon purple">◷</span>
                <div>
                  <span>Всего занятий</span>
                  <strong>{classes.length}</strong>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon green">✓</span>
                <div>
                  <span>Учебных предметов</span>
                  <strong>{new Set(classes.map((item) => item.subject)).size}</strong>
                </div>
              </div>
            </section>

            <section className="schedule-section">
              <div className="schedule-heading">
                <div>
                  <h2>Расписание занятий</h2>
                  <p>{formatDate(selectedDate)}</p>
                </div>
                <ScheduleTabs
                  activeTab={activeTab}
                  setActiveTab={changeTab}
                />
              </div>

              <div className="schedule-list">
                {visibleClasses.length > 0 ? (
                  visibleClasses.map((item) => (
                    <article className="class-card" key={item.id}>
                      <div className="class-time">
                        <strong>{item.start}</strong>
                        <span>{item.end}</span>
                      </div>
                      <div
                        className="class-color"
                        style={{ backgroundColor: item.color }}
                      />
                      <div className="class-info">
                        <h3>{item.title}</h3>
                        <span>{item.subject}</span>
                        <div className="class-details">
                          <span>⌖ {item.room || "Аудитория не указана"}</span>
                          <span>♙ {item.teacher || "Преподаватель не указан"}</span>
                        </div>
                      </div>
                      <span className="class-status">Запланировано</span>
                    </article>
                  ))
                ) : (
                  <div className="empty-state">
                    <div>▦</div>
                    <h3>Занятий не найдено</h3>
                    <p>Попробуйте изменить фильтры или добавить занятие.</p>
                  </div>
                )}
              </div>
            </section>
          </>
        ) : (
          <section className="schedule-section other-section">
            <h2>
              {activeSection === "tasks" ? "Мои задачи" :
                activeSection === "subjects" ? "Учебные предметы" : "Статистика"}
            </h2>
            <p>Раздел находится в разработке.</p>
          </section>
        )}
      </main>

      <aside className="right-panel">
        <Calendar
          selectedDate={selectedDate}
          setSelectedDate={(date) => {
            setSelectedDate(date);
            setActiveTab("Сегодня");
          }}
          classes={classes}
        />

        <div className="upcoming-card">
          <h3>Ближайшие занятия</h3>
          {classes
            .filter((item) => item.date >= dateKey(new Date()))
            .sort((a, b) =>
              a.date.localeCompare(b.date) || a.start.localeCompare(b.start)
            )
            .slice(0, 3)
            .map((item) => (
              <div className="upcoming-item" key={item.id}>
                <span className="upcoming-time">{item.start}</span>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.subject}</span>
                </div>
              </div>
            ))}
        </div>

        <div className="tip-card">
          <span>✦ Совет дня</span>
          <p>Планируйте занятия заранее и оставляйте время для отдыха!</p>
        </div>
      </aside>
    </div>
  );
}
