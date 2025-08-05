
import React, { useState } from 'react';
// Main entry point for the Super Todo App
// Imports all main page components and the bottom navigation
import Home from './pages/Home'; // Dashboard page
import TaskPage from './pages/TaskPage'; // Main tasks page
import SubTaskPage from './pages/SubTaskPage'; // Sub-tasks page
import BottomNav from './components/BottomNav'; // Bottom navigation bar


// App component manages the current page and renders the main layout
function App() {
  // State to track which page is active (home, task, subtask, etc)
  const [page, setPage] = useState('home');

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
