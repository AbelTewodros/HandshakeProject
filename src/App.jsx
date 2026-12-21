import { useState } from 'react';
import jobs from './data/jobs.json';
import FilterBar from './components/FilterBar.jsx';
import JobDetail from './components/JobDetail.jsx';
import JobList from './components/JobList.jsx';
import ShortcutBar from './components/ShortcutBar.jsx';
import Sidebar from './components/Sidebar.jsx';
import TopNav from './components/TopNav.jsx';
import styles from './App.module.css';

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
          <JobList jobs={jobs} selectedId={selectedId} onSelect={setSelectedId} />
          <div className={styles.detail}>
            <JobDetail job={selectedJob} />
          </div>
        </div>
      </main>
    </div>
  );
}
