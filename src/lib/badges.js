// Pure badge helpers — no React, no DOM. Keep UI concerns out of here.

const APPLY_BADGES = {
  handshake: { label: 'Apply on Handshake', variant: 'handshake' },
  external: { label: 'Apply externally', variant: 'external' },
};

export function getApplyBadge(job) {
  return APPLY_BADGES[job.applyType] ?? null;
}
