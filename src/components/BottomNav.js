
import React from 'react';
import { BottomNavigation, BottomNavigationAction } from '@mui/material';
import { Home, CheckCircle, PlaylistAddCheck, Settings } from '@mui/icons-material';

// BottomNav component: persistent bottom navigation bar for page switching
// Uses Material UI BottomNavigation and icons
const BottomNav = ({ current, onChange }) => {
  // Menu items for navigation
  const menu = [
    { key: 'home', label: 'Home', icon: <Home /> },
    { key: 'task', label: 'Task', icon: <CheckCircle /> },
    { key: 'subtask', label: 'Sub-task', icon: <PlaylistAddCheck /> },
    { key: 'setting', label: 'Setting', icon: <Settings /> },
  ];

  return (
    <BottomNavigation
      value={current}
      onChange={(event, newValue) => {
        onChange(newValue);
      }}
      showLabels
      className="fixed-bottom bg-white border-top shadow-lg"
    >
      {/* Render each navigation action */}
      {menu.map((item) => (
        <BottomNavigationAction key={item.key} label={item.label} value={item.key} icon={item.icon} />
      ))}
    </BottomNavigation>
  );
};

export default BottomNav;