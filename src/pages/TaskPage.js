import React from 'react';
import Header from '../components/Header';
import { Card, Button } from 'react-bootstrap';
import { Add } from '@mui/icons-material';

const TaskPage = ({ setPage }) => {
  return (
    <div className="container-fluid">
      <Header title="Main Tasks" />
      <Card className="shadow-sm mt-4">
        <Card.Body className="text-center">
          <Card.Title as="h2">Main Tasks List</Card.Title>
          <Card.Text className="text-muted">
            This section will display your main tasks.
          </Card.Text>
          <Card.Text className="text-muted small">
            You can integrate the task management logic here later, including adding, editing, and deleting tasks.
          </Card.Text>
          <Button variant="primary" className="mt-3" onClick={() => alert('Add Main Task functionality goes here!')}>
            <Add /> Add New Task
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
};

export default TaskPage;