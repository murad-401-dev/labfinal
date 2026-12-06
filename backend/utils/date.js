// Date helpers. All dates are "YYYY-MM-DD" strings in local time.

// Date object -> "YYYY-MM-DD"
function toDateStr(d) {
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

// Today's date as "YYYY-MM-DD"
function today() {
  return toDateStr(new Date());
}

// Add (or subtract) days to a "YYYY-MM-DD" string
function addDays(dateStr, days) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return toDateStr(d);
}

// Whole days from dateA to dateB (positive if dateB is later)
function daysBetween(dateA, dateB) {
  const a = new Date(dateA + 'T00:00:00');
  const b = new Date(dateB + 'T00:00:00');
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

module.exports = { today, addDays, daysBetween };
