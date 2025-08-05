import React, { useState, useEffect } from 'react';
import TaskList from './TaskList';
import AddTaskForm from './AddTaskForm';

const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [sortBy, setSortBy] = useState('status');

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (storedTasks) {
      setTasks(storedTasks);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), status: 'not started', subTasks: [] }]);
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const editTask = (taskId, updatedTask) => {
    setTasks(tasks.map(task => (task.id === taskId ? { ...task, ...updatedTask } : task)));
  };

  const addSubTask = (mainTaskId, subTask) => {
    const newTasks = tasks.map(task => {
      if (task.id === mainTaskId) {
        return {
          ...task,
          subTasks: [...task.subTasks, { ...subTask, id: Date.now(), status: 'not started' }]
        };
      }
      return task;
    });
    setTasks(newTasks);
  };

  const editSubTask = (mainTaskId, subTaskId, updatedSubTask) => {
    const newTasks = tasks.map(task => {
      if (task.id === mainTaskId) {
        const updatedSubTasks = task.subTasks.map(subTask => {
          if (subTask.id === subTaskId) {
            return { ...subTask, ...updatedSubTask };
          }
          return subTask;
        });
        return { ...task, subTasks: updatedSubTasks };
      }
      return task;
    });
    setTasks(newTasks);
  };

  const deleteSubTask = (mainTaskId, subTaskId) => {
    const newTasks = tasks.map(task => {
      if (task.id === mainTaskId) {
        const updatedSubTasks = task.subTasks.filter(subTask => subTask.id !== subTaskId);
        return { ...task, subTasks: updatedSubTasks };
      }
      return task;
    });
    setTasks(newTasks);
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortBy === 'status') {
      return a.status.localeCompare(b.status);
    } else if (sortBy === 'startDate') {
      return new Date(a.startDate) - new Date(b.startDate);
    } else if (sortBy === 'endDate') {
      return new Date(a.endDate) - new Date(b.endDate);
    }
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Todo App</h1>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <AddTaskForm addTask={addTask} />
          <div className="flex justify-end mb-4">
            <span className="text-sm font-medium text-gray-700 mr-2">Sort by:</span>
            <button onClick={() => setSortBy('status')} className={`px-2 py-1 text-sm rounded-md ${sortBy === 'status' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}>Status</button>
            <button onClick={() => setSortBy('startDate')} className={`ml-2 px-2 py-1 text-sm rounded-md ${sortBy === 'startDate' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}>Start Date</button>
            <button onClick={() => setSortBy('endDate')} className={`ml-2 px-2 py-1 text-sm rounded-md ${sortBy === 'endDate' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}>End Date</button>
          </div>
          <TaskList tasks={sortedTasks} deleteTask={deleteTask} editTask={editTask} addSubTask={addSubTask} editSubTask={editSubTask} deleteSubTask={deleteSubTask} />
        </div>
      </main>
    </div>
  );
};

export default Todo;
