
import React from 'react';
import Header from '../components/Header';
import { Card, Button } from 'react-bootstrap';
import { Add } from '@mui/icons-material';

const SubTaskPage = ({ setPage }) => {
  return (
    <div className="container-fluid">
      <Header title="Sub-Tasks" />
      <Card className="shadow-sm mt-4">
        <Card.Body className="text-center">
          <Card.Title as="h2">Sub-Tasks List</Card.Title>
          <Card.Text className="text-muted">
            This section will display your sub-tasks.
          </Card.Text>
          <Card.Text className="text-muted small">
            You can integrate the sub-task management logic here later, including adding, editing, and deleting sub-tasks.
          </Card.Text>
          <Button variant="primary" className="mt-3" onClick={() => alert('Add Sub-Task functionality goes here!')}>
            <Add /> Add New Sub-Task
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
};

export default SubTaskPage;
