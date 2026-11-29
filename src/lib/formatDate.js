/** Chuyển chuỗi ISO / Date thành chuỗi dễ đọc, ví dụ "Nov 25, 2026, 9:15 PM". */
export default function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
