import React, { useState } from 'react';
import './CommentForm.css';

const CommentForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    content: '',
    author: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.content.trim()) {
      alert('Comment content is required');
      return;
    }

    const submitData = {
      content: formData.content,
      author: formData.author || 'Anonymous'
    };

    onSubmit(submitData);
    setFormData({ content: '', author: '' });
  };

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="author">Your Name (optional)</label>
        <input
          type="text"
          id="author"
          name="author"
          value={formData.author}
          onChange={handleChange}
          placeholder="Enter your name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="content">Comment *</label>
        <textarea
          id="content"
          name="content"
          value={formData.content}
          onChange={handleChange}
          rows="3"
          placeholder="Enter your comment..."
          required
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          Add Comment
        </button>
      </div>
    </form>
  );
};

export default CommentForm;