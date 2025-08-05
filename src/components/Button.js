import React from 'react';

const Button = ({ onClick, type = 'button', children, className }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-6 py-3 font-semibold rounded-lg text-white transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;