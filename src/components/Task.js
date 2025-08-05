import React, { useState } from 'react';
import EditTaskForm from './EditTaskForm';
import SubTaskList from './SubTaskList';
import AddSubTaskForm from './AddSubTaskForm';
import Button from './Button';

const Task = ({ task, deleteTask, editTask, addSubTask, editSubTask, deleteSubTask }) => {
  const [isEditing, setEditing] = useState(false);

  const getStatusColor = () => {
    if (task.status === 'done') {
      return 'bg-green-100 border-green-400';
    }
    if (task.status === 'delay' && new Date(task.endDate) < new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)) {
      return 'bg-red-100 border-red-400';
    }
    return 'bg-white border-gray-200';
  };

  return (
    <div className={`shadow-lg rounded-lg p-6 mb-6 border-l-4 ${getStatusColor()}`}>
      {isEditing ? (
        <EditTaskForm task={task} editTask={editTask} setEditing={setEditing} />
      ) : (
        <div>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold text-gray-800">{task.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{task.description}</p>
            </div>
            <div className="flex items-center">
              <Button onClick={() => setEditing(true)} className="bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg shadow-orange-500/50 text-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z"></path><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd"></path></svg>
              </Button>
              <Button onClick={() => deleteTask(task.id)} className="bg-gradient-to-r from-red-500 to-pink-500 shadow-lg shadow-pink-500/50 text-white ml-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
              </Button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <p><span className="font-semibold">PIC:</span> {task.pic}</p>
              <p><span className="font-semibold">Status:</span> <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">{task.status}</span></p>
            </div>
            <div>
              <p><span className="font-semibold">Start Date:</span> {task.startDate}</p>
              <p><span className="font-semibold">End Date:</span> {task.endDate}</p>
            </div>
          </div>
          <div className="mt-6">
            <h4 className="text-md font-semibold text-gray-700">Sub-Tasks</h4>
            {task.subTasks && task.subTasks.length > 0 ? (
              <SubTaskList subTasks={task.subTasks} mainTaskId={task.id} editSubTask={editSubTask} deleteSubTask={deleteSubTask} />
            ) : (
              <p className="text-sm text-gray-500 mt-2">No sub-tasks yet.</p>
            )}
            <AddSubTaskForm mainTaskId={task.id} addSubTask={addSubTask} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Task;