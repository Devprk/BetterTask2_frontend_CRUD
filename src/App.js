import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import { taskService } from './services/taskService';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState({ status: '', priority: '' });
  const [backendStatus, setBackendStatus] = useState('checking');
  const [loading, setLoading] = useState(true);

  // ✅ Check backend connection
  useEffect(() => {
    checkBackendConnection();
  }, []);

  const checkBackendConnection = async () => {
    try {
      const response = await fetch('http://localhost:5000/');
      if (response.ok) {
        setBackendStatus('connected');
      } else {
        setBackendStatus('disconnected');
      }
    } catch (error) {
      setBackendStatus('disconnected');
    }
  };

  // ✅ Load tasks based on filter
  useEffect(() => {
    loadTasks();
  }, [filter]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const tasksData = await taskService.getTasks(filter);
      setTasks(tasksData);
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Create a new task
  const handleCreateTask = async (taskData) => {
    try {
      await taskService.createTask(taskData);
      setShowForm(false);
      loadTasks();
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  // ✅ Update an existing task
  const handleUpdateTask = async (taskId, taskData) => {
    try {
      await taskService.updateTask(taskId, taskData);
      setEditingTask(null);
      setShowForm(false);
      loadTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  // ✅ Delete a task
  const handleDeleteTask = async (taskId) => {
    try {
      await taskService.deleteTask(taskId);
      loadTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  // ✅ Edit button handler
  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  // ✅ Cancel form
  const handleCancelForm = () => {
    setEditingTask(null);
    setShowForm(false);
  };

  return (
    <div className="app">
      {/* Header Section */}
      <header className="app-header">
        <div className="header-left">
          <h1>Better Task Manager</h1>
          <p>Manage your tasks and comments efficiently</p>
        </div>

        <div className="header-right">
          <div className={`backend-status ${backendStatus}`}>
            <span className="status-dot"></span>
            {backendStatus === 'connected' ? 'Backend Connected' : 'Backend Disconnected'}
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            + Add New Task
          </button>
        </div>
      </header>

      {/* Filters */}
      <div className="app-filters">
        <select
          value={filter.status}
          onChange={(e) => setFilter({ ...filter, status: e.target.value })}
        >
          <option value="">All Status</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <select
          value={filter.priority}
          onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
        >
          <option value="">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button className="btn refresh-btn" onClick={loadTasks}>
          🔄 Refresh
        </button>
      </div>

      {/* Main Section */}
      <main className="app-main">
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : showForm ? (
          <TaskForm
            task={editingTask}
            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
            onCancel={handleCancelForm}
          />
        ) : (
          <TaskList
            tasks={tasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        © 2025 Better. Prashant Kumar | Powered by Prashant Kumar
      </footer>
    </div>
  );
}

export default App;
