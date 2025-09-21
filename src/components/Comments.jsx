import React, { useState } from "react";
import { useBlog } from "../context/BlogContext";

export default function Comments({ postId }) {
  const { 
    getCommentsByPostId, 
    getUserById, 
    addComment, 
    likeComment, 
    deleteComment,
    currentUser 
  } = useBlog();
  
  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [editingComment, setEditingComment] = useState(null);
  const [editText, setEditText] = useState("");

  const comments = getCommentsByPostId(postId);

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    addComment({
      postId: parseInt(postId),
      content: newComment.trim()
    });
    setNewComment("");
  };

  const handleReply = (commentId) => {
    if (!replyText.trim()) return;

    addComment({
      postId: parseInt(postId),
      content: replyText.trim(),
      parentId: commentId
    });
    setReplyingTo(null);
    setReplyText("");
  };

  const handleEdit = (comment) => {
    if (!editText.trim()) return;
    
    // In a real app, you'd call updateComment here
    setEditingComment(null);
    setEditText("");
  };

  const handleDelete = (commentId) => {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      deleteComment(commentId);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return "Just now";
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 168) {
      return `${Math.floor(diffInHours / 24)}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const renderComment = (comment) => {
    const author = getUserById(comment.author);
    const isAuthor = currentUser?.id === comment.author;
    const isEditing = editingComment === comment.id;

    return (
      <div key={comment.id} className="comment-item">
        <div className="comment-avatar">
          {author?.avatar || "👤"}
        </div>
        
        <div className="comment-content">
          <div className="comment-header">
            <div className="comment-author">
              <span className="author-name">{author?.name || "Anonymous"}</span>
              <span className="comment-date">{formatDate(comment.date)}</span>
            </div>
            
            {isAuthor && (
              <div className="comment-actions">
                <button 
                  onClick={() => {
                    setEditingComment(comment.id);
                    setEditText(comment.content);
                  }}
                  className="action-btn edit-btn"
                >
                  ✏️
                </button>
                <button 
                  onClick={() => handleDelete(comment.id)}
                  className="action-btn delete-btn"
                >
                  🗑️
                </button>
              </div>
            )}
          </div>
          
          {isEditing ? (
            <div className="edit-comment">
              <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="edit-textarea"
                rows="3"
              />
              <div className="edit-actions">
                <button 
                  onClick={() => handleEdit(comment)}
                  className="save-btn"
                >
                  Save
                </button>
                <button 
                  onClick={() => {
                    setEditingComment(null);
                    setEditText("");
                  }}
                  className="cancel-btn"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="comment-text">
              {comment.content}
            </div>
          )}
          
          <div className="comment-footer">
            <button 
              onClick={() => likeComment(comment.id)}
              className="like-btn"
            >
              <span className="like-icon">❤️</span>
              <span className="like-count">{comment.likes}</span>
            </button>
            
            <button 
              onClick={() => setReplyingTo(comment.id)}
              className="reply-btn"
            >
              💬 Reply
            </button>
          </div>
          
          {replyingTo === comment.id && (
            <div className="reply-form">
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write your reply..."
                className="reply-textarea"
                rows="3"
              />
              <div className="reply-actions">
                <button 
                  onClick={() => handleReply(comment.id)}
                  className="submit-reply-btn"
                >
                  Reply
                </button>
                <button 
                  onClick={() => {
                    setReplyingTo(null);
                    setReplyText("");
                  }}
                  className="cancel-reply-btn"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="comments-section">
      <div className="comments-header">
        <h3 className="comments-title">
          <span className="title-icon">💬</span>
          Comments ({comments.length})
        </h3>
      </div>

      {currentUser ? (
        <form onSubmit={handleSubmitComment} className="comment-form">
          <div className="comment-input-wrapper">
            <div className="comment-avatar">
              {currentUser.avatar}
            </div>
            <div className="comment-input-container">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your thoughts..."
                className="comment-textarea"
                rows="3"
              />
              <div className="comment-form-actions">
                <button 
                  type="submit" 
                  className="submit-comment-btn"
                  disabled={!newComment.trim()}
                >
                  <span className="btn-icon">📤</span>
                  Post Comment
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="login-prompt">
          <p>Please <button className="login-link">sign in</button> to leave a comment.</p>
        </div>
      )}

      <div className="comments-list">
        {comments.length === 0 ? (
          <div className="no-comments">
            <div className="no-comments-icon">💭</div>
            <p>No comments yet. Be the first to share your thoughts!</p>
          </div>
        ) : (
          comments.map(renderComment)
        )}
      </div>
    </div>
  );
} 