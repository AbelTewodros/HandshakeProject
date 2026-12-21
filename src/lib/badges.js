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
