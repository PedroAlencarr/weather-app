export const formatDate = (
  date: Date,
  includeWeekday: boolean = false,
): string => {
  const monthNames = [
    "jan",
    "fev",
    "mar",
    "abr",
    "mai",
    "jun",
    "jul",
    "ago",
    "set",
    "out",
    "nov",
    "dez",
  ];

  const day = date.getDate();
  const month = monthNames[date.getMonth()];

  if (includeWeekday) {
    const weekdayName = getWeekday(date, true);
    return `${day} ${month}, ${weekdayName}`;
  }

  return `${day} ${month}`;
};

export const formatTime = (date: Date): string => {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
};

export const getWeekday = (
  date: Date,
  abbreviated: boolean = false,
): string => {
  const weekdays = [
    "Domingo",
    "Segunda",
    "Terça",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sábado",
  ];
  const weekdaysShort = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];

  const index = date.getDay();

  return abbreviated ? weekdaysShort[index] : weekdays[index];
};

export const formatDateTime = (date: Date): string => {
  const dateStr = formatDate(date);
  const timeStr = formatTime(date);
  return `${dateStr}, ${timeStr}`;
};

export const isToday = (date: Date): boolean => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

export const isTomorrow = (date: Date): boolean => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  return (
    date.getDate() === tomorrow.getDate() &&
    date.getMonth() === tomorrow.getMonth() &&
    date.getFullYear() === tomorrow.getFullYear()
  );
};

export const getRelativeDate = (date: Date): string => {
  if (isToday(date)) return "Hoje";
  if (isTomorrow(date)) return "Amanhã";
  return formatDate(date);
};
