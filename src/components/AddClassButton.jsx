import React, { useState } from "react";

export default function AddClassButton({ onAdd }) {
  const [isOpen, setIsOpen] = useState(false);

  const [form, setForm] = useState({
    title: "",
    subject: "Программирование",
    date: new Date().toLocaleDateString("en-CA"),
    start: "09:00",
    end: "10:30",
    room: "",
    teacher: "",
  });

  const updateField = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = (e) => {
    e.preventDefault();

    onAdd({
      ...form,
      id: Date.now(),
      color: "#5B9BD5",
    });

    setIsOpen(false);
    setForm({
      title: "",
      subject: "Программирование",
      date: new Date().toLocaleDateString("en-CA"),
      start: "09:00",
      end: "10:30",
      room: "",
      teacher: "",
    });
  };

  return (
    <>
      <button className="add-class-button" onClick={() => setIsOpen(true)}>
        + Добавить занятие
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-heading">
              <h2>Новое занятие</h2>
              <button onClick={() => setIsOpen(false)}>×</button>
            </div>

            <form onSubmit={submitForm}>
              <label>Название занятия</label>
              <input
                name="title"
                value={form.title}
                onChange={updateField}
                placeholder="Например, Веб-разработка"
                required
              />

              <label>Предмет</label>
              <select name="subject" value={form.subject} onChange={updateField}>
                <option>Программирование</option>
                <option>Информационные системы</option>
                <option>Дизайн</option>
                <option>Маркетинг</option>
                <option>Другие предметы</option>
              </select>

              <label>Дата</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={updateField}
                required
              />

              <div className="form-row">
                <div>
                  <label>Начало</label>
                  <input type="time" name="start" value={form.start} onChange={updateField} required />
                </div>
                <div>
                  <label>Окончание</label>
                  <input type="time" name="end" value={form.end} onChange={updateField} required />
                </div>
              </div>

              <label>Аудитория</label>
              <input name="room" value={form.room} onChange={updateField} placeholder="Аудитория 305" />

              <label>Преподаватель</label>
              <input name="teacher" value={form.teacher} onChange={updateField} placeholder="ФИО преподавателя" />

              <button className="modal-submit" type="submit">
                Сохранить занятие
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
