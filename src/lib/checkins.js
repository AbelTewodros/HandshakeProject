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

const pluralDays = (n) => `${n} day${n === 1 ? '' : 's'}`;
const formatDays = (days) => (days === 0 ? 'today' : `${pluralDays(days)} ago`);

// Toast copy for clicking "Apply externally". Ties the check-in timing to
// PROMPT_MIN_DAYS so the message can't drift from when the prompt opens.
export function getExternalApplyMessage(job, existingApplication) {
  const weeks = PROMPT_MIN_DAYS / 7;
  if (existingApplication) {
    const { appliedDaysAgo } = existingApplication;
    const timing =
      appliedDaysAgo < PROMPT_MIN_DAYS
        ? `we'll check in ${pluralDays(PROMPT_MIN_DAYS - appliedDaysAgo)} from now`
        : appliedDaysAgo <= PROMPT_MAX_DAYS
          ? "we're asking whether you've heard back"
          : 'the check-in window has passed';
    return `You applied to ${job.company} ${formatDays(appliedDaysAgo)}; ${timing}.`;
  }
  return `Application recorded. In the real flow you'd continue on ${job.company}'s site. We'll check in about ${weeks} weeks from now to ask if you heard back.`;
}

// Shown when the prompt is dismissed. Expiry is derived from PROMPT_MAX_DAYS.
export const CHECKIN_DISMISSED_MESSAGE = `In the real version, this check-in would appear again on your next visit, until it expires ${PROMPT_MAX_DAYS / 7} weeks after you applied.`;
