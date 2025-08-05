import React, { useState } from 'react';
import EditSubTaskForm from './EditSubTaskForm';
import Button from './Button';

const SubTask = ({ subTask, mainTaskId, editSubTask, deleteSubTask }) => {
  const [isEditing, setEditing] = useState(false);

  return (
    <div className="bg-gray-50 p-4 rounded-lg shadow mt-2">
      {isEditing ? (
        <EditSubTaskForm subTask={subTask} mainTaskId={mainTaskId} editSubTask={editSubTask} setEditing={setEditing} />
      ) : (
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-800">{subTask.name}</p>
            <p className="text-sm text-gray-600">{subTask.description}</p>
          </div>
          <div className="flex items-center">
            <Button onClick={() => setEditing(true)} className="bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg shadow-orange-500/50 text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z"></path><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd"></path></svg>
            </Button>
            <Button onClick={() => deleteSubTask(mainTaskId, subTask.id)} className="bg-gradient-to-r from-red-500 to-pink-500 shadow-lg shadow-pink-500/50 text-white ml-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubTask;