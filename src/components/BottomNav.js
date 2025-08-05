import React from 'react';
import { BottomNavigation, BottomNavigationAction } from '@mui/material';
import { Home, CheckCircle, PlaylistAddCheck, Settings } from '@mui/icons-material';

const BottomNav = ({ current, onChange }) => {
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
      {menu.map((item) => (
        <BottomNavigationAction key={item.key} label={item.label} value={item.key} icon={item.icon} />
      ))}
    </BottomNavigation>
  );
};

export default BottomNav;