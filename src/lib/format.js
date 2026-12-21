// Matches Handshake's compact relative ages: "4d ago", "3wk ago", "1mo ago".
export function formatPostedAge(daysAgo) {
  if (daysAgo < 1) return 'Today';
  if (daysAgo < 7) return `${daysAgo}d ago`;
  if (daysAgo < 30) return `${Math.floor(daysAgo / 7)}wk ago`;
  return `${Math.floor(daysAgo / 30)}mo ago`;
}
