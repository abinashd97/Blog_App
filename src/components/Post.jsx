import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useBlog } from "../context/BlogContext";
import Comments from "./Comments";

export default function Post() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    getPostById, 
    deletePost, 
    updatePost, 
    likePost, 
    viewPost, 
    getUserById, 
    getCategoryById,
    currentUser 
  } = useBlog();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: "",
    content: "",
    author: "",
    tags: ""
  });

  const post = getPostById(id);

  // Track post view
  useEffect(() => {
    if (post) {
      viewPost(post.id);
    }
  }, [post, viewPost]);

  if (!post) {
    return (
      <div className="post-not-found">
        <h2>Post Not Found</h2>
        <p>The post you're looking for doesn't exist.</p>
        <Link to="/posts" className="back-button">Back to Posts</Link>
      </div>
    );
  }

  const handleEdit = () => {
    setEditForm({
      title: post.title,
      content: post.content,
      author: post.author,
      tags: post.tags.join(", ")
    });
    setIsEditing(true);
  };

  const handleSave = () => {
    const updatedPost = {
      ...post,
      title: editForm.title,
      content: editForm.content,
      author: editForm.author,
      tags: editForm.tags.split(",").map(tag => tag.trim()).filter(tag => tag)
    };
    updatePost(updatedPost);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      deletePost(post.id);
      navigate("/posts");
    }
  };

  if (isEditing) {
    return (
      <div className="post-edit">
        <h2>Edit Post</h2>
        <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
          <div className="form-group">
            <label>Title:</label>
            <input
              type="text"
              value={editForm.title}
              onChange={(e) => setEditForm({...editForm, title: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Author:</label>
            <input
              type="text"
              value={editForm.author}
              onChange={(e) => setEditForm({...editForm, author: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Content:</label>
            <textarea
              value={editForm.content}
              onChange={(e) => setEditForm({...editForm, content: e.target.value})}
              required
              rows="10"
            />
          </div>
          <div className="form-group">
            <label>Tags (comma-separated):</label>
            <input
              type="text"
              value={editForm.tags}
              onChange={(e) => setEditForm({...editForm, tags: e.target.value})}
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="save-button">Save Changes</button>
            <button 
              type="button" 
              onClick={() => setIsEditing(false)}
              className="cancel-button"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  const author = getUserById(post.author);
  const category = getCategoryById(post.category);

  return (
    <div className="post-detail">
      {post.image && (
        <div className="post-image">
          <img src={post.image} alt={post.title} />
        </div>
      )}
      
      <div className="post-header">
        <div className="post-title-section">
          <h1>{post.title}</h1>
          {post.featured && (
            <span className="featured-badge">⭐ Featured</span>
          )}
        </div>
        
        <div className="post-actions">
          <button onClick={() => likePost(post.id)} className="like-button">
            <span className="like-icon">❤️</span>
            <span className="like-count">{post.likes}</span>
          </button>
          
          {currentUser && (
            <>
              <button onClick={handleEdit} className="edit-button">
                <span className="btn-icon">✏️</span>
                Edit
              </button>
              <button onClick={handleDelete} className="delete-button">
                <span className="btn-icon">🗑️</span>
                Delete
              </button>
            </>
          )}
          
          <Link to="/posts" className="back-button">
            <span className="btn-icon">←</span>
            Back to Posts
          </Link>
        </div>
      </div>
      
      <div className="post-meta">
        <div className="meta-row">
          <div className="author-info">
            <span className="author-avatar">{author?.avatar || "👤"}</span>
            <div className="author-details">
              <span className="author-name">{author?.name || "Anonymous"}</span>
              <span className="post-date">{new Date(post.date).toLocaleDateString()}</span>
            </div>
          </div>
          
          <div className="post-stats">
            <span className="stat-item">
              <span className="stat-icon">👁️</span>
              {post.views} views
            </span>
            <span className="stat-item">
              <span className="stat-icon">⏱️</span>
              {post.readTime} min read
            </span>
          </div>
        </div>
        
        {category && (
          <div className="category-badge" style={{ backgroundColor: category.color }}>
            <span className="category-icon">{category.icon}</span>
            {category.name}
          </div>
        )}
      </div>
      
      <div className="post-content">
        <p>{post.content}</p>
      </div>
      
      <div className="post-tags">
        {post.tags.map(tag => (
          <span key={tag} className="tag">
            <span className="tag-icon">🏷️</span>
            {tag}
          </span>
        ))}
      </div>
      
      <Comments postId={id} />
    </div>
  );
}
