import api from './api';

export const taskService = {
  // Get all tasks with optional filtering
  async getTasks(filters = {}) {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.priority) params.append('priority', filters.priority);
    
    const queryString = params.toString();
    const url = `/tasks${queryString ? `?${queryString}` : ''}`;
    
    return await api.get(url);
  },

  // Get a single task by ID
  async getTaskById(taskId) {
    return await api.get(`/tasks/${taskId}`);
  },

  // Create a new task
  async createTask(taskData) {
    return await api.post('/tasks/', taskData);
  },

  // Update an existing task
  async updateTask(taskId, taskData) {
    return await api.put(`/tasks/${taskId}`, taskData);
  },

  // Delete a task
  async deleteTask(taskId) {
    return await api.delete(`/tasks/${taskId}`);
  },
};

// Comment service
export const commentService = {
  // Get comments for a task
  async getComments(taskId) {
    return await api.get(`/comments/task/${taskId}`);
  },

  // Create a new comment
  async createComment(commentData) {
    return await api.post('/comments/', commentData);
  },

  // Update a comment
  async updateComment(commentId, commentData) {
    return await api.put(`/comments/${commentId}`, commentData);
  },

  // Delete a comment
  async deleteComment(commentId) {
    return await api.delete(`/comments/${commentId}`);
  },
};