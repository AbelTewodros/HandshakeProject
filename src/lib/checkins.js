// Pure check-in helpers — no React, no DOM.

const PROMPT_MIN_DAYS = 14;
const PROMPT_MAX_DAYS = 28;

export const CHECKIN_ANSWERS = [
  { value: 'heard_back', label: 'Heard back' },
  { value: 'nothing', label: 'Nothing yet' },
  { value: 'didnt_apply', label: "Didn't apply" },
];

// First external application applied 14–28 days ago that this user hasn't
// checked in on. checkins.json is anonymous crowd data, so "already checked
// in" is tracked separately via submittedJobIds rather than inferred from it.
export function findCheckInCandidate(applications, jobs, submittedJobIds = new Set()) {
  for (const app of applications) {
    const job = jobs.find((j) => j.id === app.jobId);
    if (!job || job.applyType !== 'external') continue;
    if (app.appliedDaysAgo < PROMPT_MIN_DAYS || app.appliedDaysAgo > PROMPT_MAX_DAYS) continue;
    if (submittedJobIds.has(job.id)) continue;
    return { job, appliedDaysAgo: app.appliedDaysAgo };
  }
  return null;
}
