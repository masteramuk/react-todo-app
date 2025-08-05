import Header from '../components/Header';
import { Card, Button } from 'react-bootstrap';
import { Add } from '@mui/icons-material';


// SubTaskPage component: displays the sub-tasks list and add button
// (Sub-task management logic to be implemented)
const SubTaskPage = ({ setPage }) => {
  return (
    <div className="container-fluid">
      {/* Page header */}
      <Header title="Sub-Tasks" />
      {/* Sub-tasks card */}
      <Card className="shadow-sm mt-4">
        <Card.Body className="text-center">
          <Card.Title as="h2">Sub-Tasks List</Card.Title>
          <Card.Text className="text-muted">
            This section will display your sub-tasks.
          </Card.Text>
          <Card.Text className="text-muted small">
            You can integrate the sub-task management logic here later, including adding, editing, and deleting sub-tasks.
          </Card.Text>
          {/* Add New Sub-Task button (functionality to be implemented) */}
          <Button variant="primary" className="mt-3" onClick={() => alert('Add Sub-Task functionality goes here!')}>
            <Add /> Add New Sub-Task
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
};

export default SubTaskPage;
