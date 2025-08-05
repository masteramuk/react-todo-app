import React, { useState } from 'react';
import Button from './Button';

const EditSubTaskForm = ({ subTask, mainTaskId, editSubTask, setEditing }) => {
  const [name, setName] = useState(subTask.name);
  const [description, setDescription] = useState(subTask.description);

  const handleSubmit = (e) => {
    e.preventDefault();
    editSubTask(mainTaskId, subTask.id, { name, description });
    setEditing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <div className="flex items-center space-x-4">
        <input
          type="text"
          className="flex-grow px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button type="submit" className="bg-gradient-to-r from-blue-500 to-indigo-500 shadow-lg shadow-indigo-500/50">
          Save
        </Button>
        <Button onClick={() => setEditing(false)} className="bg-gray-200 text-gray-700 hover:bg-gray-300">
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default EditSubTaskForm;