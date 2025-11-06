import React, { useState } from 'react';
import CommentList from './CommentList';
import CommentForm from './CommentForm';
import { commentService } from '../services/taskService';
import './TaskItem.css';

const TaskItem = ({ task, onEdit, onDelete }) => {
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [showCommentForm, setShowCommentForm] = useState(false);

  const loadComments = async () => {
    try {
      const commentsData = await commentService.getComments(task._id);
      setComments(commentsData);
    } catch (error) {
      console.error('Error loading comments:', error);
    }
  };

  const handleToggleComments = async () => {
    if (!showComments) {
      await loadComments();
    }
    setShowComments(!showComments);
  };

  const handleAddComment = async (commentData) => {
    try {
      await commentService.createComment({
        ...commentData,
        task_id: task._id
      });
      setShowCommentForm(false);
      await loadComments();
    } catch (error) {
      console.error('Error creating comment:', error);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed': return 'status-completed';
      case 'in-progress': return 'status-in-progress';
      default: return 'status-todo';
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      default: return 'priority-low';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="task-item">
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <div className="task-meta">
          <span className={`status-badge ${getStatusClass(task.status)}`}>
            {task.status}
          </span>
          <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
            {task.priority}
          </span>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-footer">
        <div className="task-dates">
          <span className="due-date">
            Due: {formatDate(task.due_date)}
          </span>
          <span className="created-date">
            Created: {formatDate(task.created_at)}
          </span>
        </div>

        <div className="task-actions">
          <button 
            className="btn btn-secondary btn-sm"
            onClick={handleToggleComments}
          >
            {showComments ? 'Hide' : 'Show'} Comments ({comments.length})
          </button>
          
          <button 
            className="btn btn-warning btn-sm"
            onClick={() => onEdit(task)}
          >
            Edit
          </button>
          
          <button 
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(task._id)}
          >
            Delete
          </button>
        </div>
      </div>

      {showComments && (
        <div className="task-comments">
          <div className="comments-header">
            <h4>Comments</h4>
            <button 
              className="btn btn-primary btn-sm"
              onClick={() => setShowCommentForm(!showCommentForm)}
            >
              {showCommentForm ? 'Cancel' : 'Add Comment'}
            </button>
          </div>

          {showCommentForm && (
            <CommentForm 
              onSubmit={handleAddComment}
              onCancel={() => setShowCommentForm(false)}
            />
          )}

          <CommentList comments={comments} />
        </div>
      )}
    </div>
  );
};

export default TaskItem;