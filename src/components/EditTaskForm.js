import React, { useState } from 'react';
import Button from './Button';

const EditTaskForm = ({ task, editTask, setEditing }) => {
  const [name, setName] = useState(task.name);
  const [description, setDescription] = useState(task.description);
  const [pic, setPic] = useState(task.pic || '');
  const [startDate, setStartDate] = useState(task.startDate || '');
  const [endDate, setEndDate] = useState(task.endDate || '');
  const [status, setStatus] = useState(task.status);

  const handleSubmit = (e) => {
    e.preventDefault();
    editTask(task.id, { name, description, pic, startDate, endDate, status });
    setEditing(false);
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Edit Task</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="task-name" className="block text-sm font-medium text-gray-700 mb-1">
              Task Name
            </label>
            <input
              type="text"
              id="task-name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="pic" className="block text-sm font-medium text-gray-700 mb-1">
              PIC (Person In Charge)
            </label>
            <input
              type="text"
              id="pic"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
              value={pic}
              onChange={(e) => setPic(e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="task-description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="task-description"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="start-date" className="block text-sm font-medium text-gray-700 mb-1">
              Start Date
            </label>
            <input
              type="date"
              id="start-date"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="end-date" className="block text-sm font-medium text-gray-700 mb-1">
              End Date
            </label>
            <input
              type="date"
              id="end-date"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              id="status"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>not started</option>
              <option>delay</option>
              <option>done</option>
              <option>pending</option>
              <option>in progress</option>
            </select>
          </div>
        </div>
        <div className="mt-6 text-right">
          <Button type="submit" className="bg-gradient-to-r from-green-500 to-teal-500 shadow-lg shadow-teal-500/50">
            Save
          </Button>
          <Button onClick={() => setEditing(false)} className="ml-2 bg-gray-200 text-gray-700 hover:bg-gray-300">
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditTaskForm;