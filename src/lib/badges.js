// Pure apply-type helpers — no React, no DOM. Keep UI concerns out of here.

const APPLY_BUTTON_LABELS = {
  handshake: 'Apply',
  external: 'Apply externally',
};

export function getApplyButtonLabel(job) {
  return APPLY_BUTTON_LABELS[job.applyType] ?? 'Apply';
}

export function isExternalApply(job) {
  return job.applyType === 'external';
}

const VERIFIED_WINDOW_DAYS = 7;
const CROWD_WINDOW_DAYS = 30;
const CROWD_MIN_CHECKINS = 10;
const CROWD_MIN_RATE = 0.1;

// Handshake-apply jobs whose employer acted on Handshake within the last week.
export function getVerifiedBadge(job) {
  if (job.applyType !== 'handshake') return null;
  // Posting alone doesn't count: null means no recruiter action since posting.
  // Must be checked explicitly because `null <= 7` is true in JS.
  const days = job.lastRecruiterActionDaysAgo;
  if (typeof days !== 'number' || days > VERIFIED_WINDOW_DAYS) return null;

  return {
    id: 'verified',
    label: 'Actively Recruiting',
    tooltip: 'Employer active on Handshake in the last 7 days',
  };
}

// External jobs where enough recent check-ins show applicants hearing back.
export function getCrowdBadge(job, checkins) {
  if (job.applyType !== 'external') return null;
  // No prompted applicants means no basis for a rate; skip the job entirely.
  if (!job.promptedCount) return null;

  const recent = checkins.filter((c) => c.jobId === job.id && c.daysAgo <= CROWD_WINDOW_DAYS);
  if (recent.length < CROWD_MIN_CHECKINS) return null;

  const heard = recent.filter((c) => c.answer === 'heard_back').length;
  const didnt = recent.filter((c) => c.answer === 'didnt_apply').length;
  // Still needed: if everyone prompted said "didn't apply", this hits 0.
  const applicants = job.promptedCount - didnt;
  if (applicants <= 0) return null;

  if (heard / applicants < CROWD_MIN_RATE) return null;

  return {
    id: 'crowd',
    label: 'Applicants hear back',
    tooltip: `Based on ${heard} of ${applicants} applicants who checked in this month`,
  };
}

// A job gets at most one badge: the two rules are split by applyType.
export function getJobBadge(job, checkins) {
  return getVerifiedBadge(job) ?? getCrowdBadge(job, checkins);
}
