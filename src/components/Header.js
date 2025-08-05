import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';

const Header = ({ title }) => {
  return (
    <AppBar position="static" className="shadow-sm rounded-bottom">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, textAlign: 'center' }}>
          {title}
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Header;