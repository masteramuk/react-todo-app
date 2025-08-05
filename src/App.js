import React, { useState } from 'react';
// Verify these paths. They assume App.js is directly in 'src',
// 'pages' is directly in 'src', and 'components' is directly in 'src'.
import Home from './pages/Home';
import TaskPage from './pages/TaskPage';
import SubTaskPage from './pages/SubTaskPage';
import BottomNav from './components/BottomNav';

function App() {
  const [page, setPage] = useState('home'); // State to manage the active page

  return (
    <div className="container-fluid vh-100 d-flex flex-column p-0 bg-light font-sans">
      {/* Main content area - padding-bottom to prevent content being hidden by BottomNav */}
      <main className="flex-grow-1 p-3 pb-5">
        {/* Render the selected page component based on 'page' state */}
        {page === 'home' && <Home setPage={setPage} />}
        {page === 'task' && <TaskPage setPage={setPage} />}
        {page === 'subtask' && <SubTaskPage setPage={setPage} />}
        {/* Add a SettingPage here if you create one later */}
        {/* {page === 'setting' && <SettingPage setPage={setPage} />} */}
      </main>

      {/* Bottom Navigation component, always visible */}
      {/* 'current' prop tells BottomNav which item is active */}
      {/* 'onChange' prop allows BottomNav to update the 'page' state */}
      <BottomNav current={page} onChange={setPage} />
    </div>
  );
}

export default App;
