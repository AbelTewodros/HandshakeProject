import { useCallback, useMemo, useState } from 'react';
import seedApplications from './data/applications.json';
import seedCheckins from './data/checkins.json';
import jobs from './data/jobs.json';
import { getCrowdBadge, getJobBadge, getVerifiedBadge } from './lib/badges.js';
import {
  CHECKIN_DISMISSED_MESSAGE,
  findCheckInCandidate,
  getExternalApplyMessage,
} from './lib/checkins.js';
import CheckInPrompt from './components/CheckInPrompt.jsx';
import FilterBar from './components/FilterBar.jsx';
import JobDetail from './components/JobDetail.jsx';
import JobList from './components/JobList.jsx';
import ShortcutBar from './components/ShortcutBar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Toast from './components/Toast.jsx';
import TopNav from './components/TopNav.jsx';
import styles from './App.module.css';

export default function App() {
  const [selectedId, setSelectedId] = useState(jobs[0]?.id);
  const [applications, setApplications] = useState(seedApplications);
  const [checkins, setCheckins] = useState(seedCheckins);
  // Chosen once on load; the prompt doesn't reopen for the next candidate mid-session.
  const [prompt, setPrompt] = useState(() => findCheckInCandidate(seedApplications, jobs));
  // { id, message, duration, action } — a fresh id remounts Toast so repeat clicks restart its timer.
  const [toast, setToast] = useState(null);
  const [responsiveOnly, setResponsiveOnly] = useState(false);

  // Recomputed whenever a check-in is added, so badges update live.
  const badgesById = useMemo(
    () => Object.fromEntries(jobs.map((job) => [job.id, getJobBadge(job, checkins)])),
    [checkins],
  );
  // Depends on checkins too, so a check-in can add a job to the filtered list live.
  const visibleJobs = useMemo(
    () =>
      responsiveOnly
        ? jobs.filter((job) => getVerifiedBadge(job) || getCrowdBadge(job, checkins))
        : jobs,
    [responsiveOnly, checkins],
  );
  // If the filter hides the selected job, fall back to the first visible one.
  const selectedJob = visibleJobs.find((job) => job.id === selectedId) ?? visibleJobs[0];

  const showToast = (message, { duration, action } = {}) =>
    setToast({ id: Date.now(), message, duration, action });

  function handleCheckIn(answer) {
    setCheckins((prev) => [...prev, { jobId: prompt.job.id, daysAgo: 0, answer }]);
    setPrompt(null);
    showToast('Thanks for checking in! Your answer helps other students.');
  }

  // Covers Not now, the close button, Escape and backdrop clicks. "Replay now"
  // stands in for the next visit so the prompt can be tried again without reloading.
  function handleDismissCheckIn() {
    const dismissed = prompt;
    setPrompt(null);
    showToast(CHECKIN_DISMISSED_MESSAGE, {
      duration: 8000,
      action: {
        label: 'Replay now',
        onClick: () => {
          setToast(null);
          setPrompt(dismissed);
        },
      },
    });
  }

  // No real redirect (no URLs in the data): record the application so the
  // check-in prompt has something to follow up on, and explain what happens next.
  function handleApplyExternal(job) {
    const existing = applications.find((app) => app.jobId === job.id);
    if (!existing) setApplications((prev) => [...prev, { jobId: job.id, appliedDaysAgo: 0 }]);
    showToast(getExternalApplyMessage(job, existing), { duration: 6000 });
  }

  const clearToast = useCallback(() => setToast(null), []);

  // Controls tagged data-out-of-scope are intentionally inert; one delegated
  // handler explains that instead of each component wiring its own.
  function handleOutOfScope(e) {
    if (!e.target.closest('[data-out-of-scope]')) return;
    e.preventDefault();
    showToast('Not part of this prototype.');
  }

  return (
    <div className={styles.app} onClick={handleOutOfScope}>
      <Sidebar />
      <main className={styles.main}>
        <TopNav />
        <FilterBar />
        <ShortcutBar
          responsiveOnly={responsiveOnly}
          onToggleResponsive={() => setResponsiveOnly((on) => !on)}
        />
        <div className={styles.content}>
          <JobList
            jobs={visibleJobs}
            badgesById={badgesById}
            selectedId={selectedJob?.id}
            onSelect={setSelectedId}
          />
          <div className={styles.detail}>
            <JobDetail
              job={selectedJob}
              badge={selectedJob && badgesById[selectedJob.id]}
              onApplyExternal={handleApplyExternal}
            />
          </div>
        </div>
      </main>

      {prompt && (
        <CheckInPrompt
          job={prompt.job}
          appliedDaysAgo={prompt.appliedDaysAgo}
          onSubmit={handleCheckIn}
          onDismiss={handleDismissCheckIn}
        />
      )}
      {toast && <Toast
          key={toast.id}
          message={toast.message}
          duration={toast.duration}
          action={toast.action}
          onDone={clearToast}
        />}
    </div>
  );
}
