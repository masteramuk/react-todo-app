
import React from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from 'chart.js';
import Header from '../components/Header';
import { Card, Table } from 'react-bootstrap';

// Register Chart.js components for use in react-chartjs-2
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);


// Home (Dashboard) page component
// Shows analytics charts and a table of pending/aging tasks
const Home = ({ setPage }) => {
  // Data for the donut chart (task status breakdown)
  const donutData = {
    labels: ['Completed', 'Pending', 'In Progress'],
    datasets: [
      {
        data: [10, 5, 8],
        backgroundColor: ['#28a745', '#ffc107', '#007bff'],
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  // Data for the bar chart (tasks/sub-tasks by status)
  const barData = {
    labels: ['Task', 'Sub-task'],
    datasets: [
      {
        label: 'Pending',
        data: [5, 7],
        backgroundColor: '#ffc107',
      },
      {
        label: 'Completed',
        data: [10, 12],
        backgroundColor: '#28a745',
      },
      {
        label: 'In Progress',
        data: [8, 4],
        backgroundColor: '#007bff',
      },
    ],
  };

  // Dummy data for the pending/aging tasks table
  const pending = [
    { type: 'Task', name: 'Task 1', planEnd: '2025-07-20', aging: 6 },
    { type: 'Sub-task', name: 'Sub 2', planEnd: '2025-07-22', aging: 4 },
    { type: 'Task', name: 'Task 3', planEnd: '2025-07-15', aging: 9 },
  ];

  return (
    <div className="container-fluid">
      {/* Page header */}
      <Header title="Dashboard" />
      {/* Analytics charts */}
      <div className="row mt-4">
        {/* Donut chart: Total Tasks by status */}
        <div className="col-md-6 mb-4">
          <Card className="shadow-sm h-100">
            <Card.Body className="d-flex flex-column align-items-center">
              <Card.Title as="h2" className="text-center mb-4">Total Tasks</Card.Title>
              <div style={{ height: '250px' }}>
                <Doughnut data={donutData} options={{ maintainAspectRatio: false, responsive: true, plugins: { legend: { position: 'bottom' } } }} />
              </div>
            </Card.Body>
          </Card>
        </div>
        {/* Bar chart: Tasks and Sub-tasks by status */}
        <div className="col-md-6 mb-4">
          <Card className="shadow-sm h-100">
            <Card.Body className="d-flex flex-column align-items-center">
              <Card.Title as="h2" className="text-center mb-4">Tasks by Status</Card.Title>
              <div style={{ height: '250px', width: '100%' }}>
                <Bar data={barData} options={{ maintainAspectRatio: false, responsive: true, plugins: { legend: { position: 'top' } } }} />
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
      <hr className="my-4" />
      {/* Table: Pending/Aging tasks and sub-tasks */}
      <Card className="shadow-sm">
        <Card.Body>
          <Card.Title as="h2" className="text-center mb-4">Pending Tasks & Sub-tasks (Aging)</Card.Title>
          <Table responsive striped bordered hover>
            <thead className="table-light">
              <tr>
                <th>Type</th>
                <th>Name</th>
                <th>Planned End</th>
                <th>Aging (days)</th>
              </tr>
            </thead>
            <tbody>
              {/* Highlight rows with aging > 7 days */}
              {pending.map((row, i) => (
                <tr key={i} className={row.aging > 7 ? 'table-danger' : ''}>
                  <td>{row.type}</td>
                  <td>{row.name}</td>
                  <td>{row.planEnd}</td>
                  <td className="fw-bold">{row.aging}</td>
                </tr>
              ))}
              {/* Show message if no pending tasks */}
              {pending.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-muted">No pending tasks.</td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Home;