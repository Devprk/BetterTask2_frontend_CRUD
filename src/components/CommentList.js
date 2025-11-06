import React from 'react';
import './CommentList.css';

const CommentList = ({ comments }) => {
  if (comments.length === 0) {
    return (
      <div className="comment-list empty">
        <p>No comments yet. Be the first to comment!</p>
      </div>
    );
  }

  return (
    <div className="comment-list">
      {comments.map(comment => (
        <div key={comment._id} className="comment-item">
          <div className="comment-content">
            <p>{comment.content}</p>
          </div>
          <div className="comment-meta">
            <span className="comment-author">By: {comment.author}</span>
            <span className="comment-date">
              {new Date(comment.created_at).toLocaleString()}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CommentList;