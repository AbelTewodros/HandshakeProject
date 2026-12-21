// Matches Handshake's compact relative ages: "4d ago", "3wk ago", "1mo ago".
export function formatPostedAge(daysAgo) {
  if (daysAgo < 1) return 'Today';
  if (daysAgo < 7) return `${daysAgo}d ago`;
  if (daysAgo < 30) return `${Math.floor(daysAgo / 7)}wk ago`;
  return `${Math.floor(daysAgo / 30)}mo ago`;
}

// Long form for the detail header: "Posted 1 week ago", "Posted 2 months ago".
export function formatPostedLong(daysAgo) {
  const plural = (n, unit) => `${n} ${unit}${n === 1 ? '' : 's'} ago`;
  if (daysAgo < 1) return 'Posted today';
  if (daysAgo < 7) return `Posted ${plural(daysAgo, 'day')}`;
  if (daysAgo < 30) return `Posted ${plural(Math.floor(daysAgo / 7), 'week')}`;
  return `Posted ${plural(Math.floor(daysAgo / 30), 'month')}`;
}
