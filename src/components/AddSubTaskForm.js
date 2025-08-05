import React, { useState } from 'react';
import Button from './Button';

const AddSubTaskForm = ({ mainTaskId, addSubTask }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addSubTask(mainTaskId, { name, description });
    setName('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <div className="flex items-center space-x-4">
        <input
          type="text"
          placeholder="New sub-task..."
          className="flex-grow px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button type="submit" className="bg-gradient-to-r from-blue-500 to-indigo-500 shadow-lg shadow-indigo-500/50">
          Add
        </Button>
      </div>
    </form>
  );
};

export default AddSubTaskForm;