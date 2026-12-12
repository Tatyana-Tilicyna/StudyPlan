
const today = new Date();

const toDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const initialClasses = [
  {
    id: 1,
    title: "Веб-разработка",
    subject: "Программирование",
    date: toDateKey(today),
    start: "09:00",
    end: "10:30",
    room: "Аудитория 305",
    teacher: "Иванов А.А.",
    color: "#5B9BD5",
  },
  {
    id: 2,
    title: "Базы данных",
    subject: "Информационные системы",
    date: toDateKey(today),
    start: "11:00",
    end: "12:30",
    room: "Аудитория 214",
    teacher: "Петрова Е.В.",
    color: "#8B78D0",
  },
  {
    id: 3,
    title: "Проектирование интерфейсов",
    subject: "Дизайн",
    date: toDateKey(today),
    start: "13:00",
    end: "14:30",
    room: "Аудитория 108",
    teacher: "Смирнов И.И.",
    color: "#E5A34B",
  },
  {
    id: 4,
    title: "Основы маркетинга",
    subject: "Маркетинг",
    date: toDateKey(today),
    start: "15:00",
    end: "16:30",
    room: "Аудитория 402",
    teacher: "Соколова Н.Н.",
    color: "#54A88B",
  },
  {
    id: 5,
    title: "JavaScript",
    subject: "Программирование",
    date: toDateKey(new Date(today.getTime() + 86400000)),
    start: "10:00",
    end: "11:30",
    room: "Аудитория 305",
    teacher: "Иванов А.А.",
    color: "#5B9BD5",
  },
];

export const subjects = [
  "Все предметы",
  "Программирование",
  "Информационные системы",
  "Дизайн",
  "Маркетинг",
];

export const formatDate = (date) =>
  new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
