import React from 'react';
import Task from './Task';

const TaskList = ({ tasks, deleteTask, editTask, addSubTask, editSubTask, deleteSubTask }) => {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Tasks</h2>
      <div>
        {tasks.map(task => (
          <Task key={task.id} task={task} deleteTask={deleteTask} editTask={editTask} addSubTask={addSubTask} editSubTask={editSubTask} deleteSubTask={deleteSubTask} />
        ))}
      </div>
    </div>
  );
};

export default TaskList;