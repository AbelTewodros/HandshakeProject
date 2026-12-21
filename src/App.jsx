import { useCallback, useMemo, useState } from 'react';
import applications from './data/applications.json';
import seedCheckins from './data/checkins.json';
import jobs from './data/jobs.json';
import { getJobBadge } from './lib/badges.js';
import { findCheckInCandidate } from './lib/checkins.js';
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
  const [checkins, setCheckins] = useState(seedCheckins);
  // Chosen once on load; the prompt doesn't reopen for the next candidate mid-session.
  const [prompt, setPrompt] = useState(() => findCheckInCandidate(applications, jobs));
  const [toast, setToast] = useState(null);

  // Recomputed whenever a check-in is added, so badges update live.
  const badgesById = useMemo(
    () => Object.fromEntries(jobs.map((job) => [job.id, getJobBadge(job, checkins)])),
    [checkins],
  );
  const selectedJob = jobs.find((job) => job.id === selectedId);

  function handleCheckIn(answer) {
    setCheckins((prev) => [...prev, { jobId: prompt.job.id, daysAgo: 0, answer }]);
    setPrompt(null);
    setToast('Thanks for checking in! Your answer helps other students.');
  }

  const clearToast = useCallback(() => setToast(null), []);

  return (
    <div className={styles.app}>
      <Sidebar />
      <main className={styles.main}>
        <TopNav />
        <FilterBar />
        <ShortcutBar />
        <div className={styles.content}>
          <JobList jobs={jobs} badgesById={badgesById} selectedId={selectedId} onSelect={setSelectedId} />
          <div className={styles.detail}>
            <JobDetail job={selectedJob} badge={badgesById[selectedId]} />
          </div>
        </div>
      </main>

      {prompt && (
        <CheckInPrompt
          job={prompt.job}
          appliedDaysAgo={prompt.appliedDaysAgo}
          onSubmit={handleCheckIn}
          onDismiss={() => setPrompt(null)}
        />
      )}
      {toast && <Toast message={toast} onDone={clearToast} />}
    </div>
  );
}
