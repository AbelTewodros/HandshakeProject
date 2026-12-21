import { useState } from 'react';
import checkins from './data/checkins.json';
import jobs from './data/jobs.json';
import { getJobBadge } from './lib/badges.js';
import FilterBar from './components/FilterBar.jsx';
import JobDetail from './components/JobDetail.jsx';
import JobList from './components/JobList.jsx';
import ShortcutBar from './components/ShortcutBar.jsx';
import Sidebar from './components/Sidebar.jsx';
import TopNav from './components/TopNav.jsx';
import styles from './App.module.css';

// Data is static, so each job's badge is computed once at load.
const badgesById = Object.fromEntries(jobs.map((job) => [job.id, getJobBadge(job, checkins)]));

export default function App() {
  const [selectedId, setSelectedId] = useState(jobs[0]?.id);
  const selectedJob = jobs.find((job) => job.id === selectedId);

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
    </div>
  );
}
