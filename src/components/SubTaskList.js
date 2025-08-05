import React from 'react';
import SubTask from './SubTask';

const SubTaskList = ({ subTasks, mainTaskId, editSubTask, deleteSubTask }) => {
  return (
    <div>
      {subTasks.map(subTask => (
        <SubTask key={subTask.id} subTask={subTask} mainTaskId={mainTaskId} editSubTask={editSubTask} deleteSubTask={deleteSubTask} />
      ))}
    </div>
  );
};

export default SubTaskList;
