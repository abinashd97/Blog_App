import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useBlog } from "../context/BlogContext";

export default function NewPost() {
  const navigate = useNavigate();
  const { addPost } = useBlog();
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author: "",
    tags: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [autoSaveStatus, setAutoSaveStatus] = useState("");

  // Character limits
  const limits = {
    title: 100,
    content: 2000,
    author: 50,
    tags: 200
  };

  // Auto-save functionality
  useEffect(() => {
    const hasContent = formData.title || formData.content || formData.author;
    if (hasContent) {
      const timer = setTimeout(() => {
        localStorage.setItem('draft-post', JSON.stringify(formData));
        setAutoSaveStatus("Draft saved");
        setTimeout(() => setAutoSaveStatus(""), 2000);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [formData]);

  // Load draft on component mount
  useEffect(() => {
    const draft = localStorage.getItem('draft-post');
    if (draft) {
      const parsedDraft = JSON.parse(draft);
      setFormData(parsedDraft);
    }
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    } else if (formData.title.length > limits.title) {
      newErrors.title = `Title must be less than ${limits.title} characters`;
    }
    
    if (!formData.content.trim()) {
      newErrors.content = "Content is required";
    } else if (formData.content.length > limits.content) {
      newErrors.content = `Content must be less than ${limits.content} characters`;
    }
    
    if (!formData.author.trim()) {
      newErrors.author = "Author is required";
    } else if (formData.author.length > limits.author) {
      newErrors.author = `Author name must be less than ${limits.author} characters`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newPost = {
      title: formData.title.trim(),
      content: formData.content.trim(),
      author: formData.author.trim(),
      date: new Date().toISOString().split('T')[0],
      tags: formData.tags.split(",").map(tag => tag.trim()).filter(tag => tag)
    };

    addPost(newPost);
    
    // Clear draft
    localStorage.removeItem('draft-post');
    
    // Reset form
    setFormData({
      title: "",
      content: "",
      author: "",
      tags: ""
    });
    
    setIsSubmitting(false);
    navigate("/posts");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const getCharacterCount = (field) => {
    return formData[field]?.length || 0;
  };

  const getCharacterCountColor = (field) => {
    const count = getCharacterCount(field);
    const limit = limits[field];
    const percentage = (count / limit) * 100;
    
    if (percentage >= 90) return "text-red-500";
    if (percentage >= 75) return "text-yellow-500";
    return "text-gray-500";
  };

  const clearDraft = () => {
    localStorage.removeItem('draft-post');
    setFormData({
      title: "",
      content: "",
      author: "",
      tags: ""
    });
    setAutoSaveStatus("Draft cleared");
    setTimeout(() => setAutoSaveStatus(""), 2000);
  };

  return (
    <div className="new-post">
      <div className="post-header">
        <h2 className="section-title">
          <span className="title-icon">✍️</span>
          Create New Post
        </h2>
        <div className="header-actions">
          <button 
            onClick={() => setShowPreview(!showPreview)}
            className="preview-btn"
          >
            <span className="btn-icon">{showPreview ? "✏️" : "👁️"}</span>
            {showPreview ? "Edit" : "Preview"}
          </button>
          <button onClick={clearDraft} className="clear-draft-btn">
            <span className="btn-icon">🗑️</span>
            Clear Draft
          </button>
        </div>
      </div>

      {autoSaveStatus && (
        <div className="auto-save-status">
          <span className="status-icon">💾</span>
          {autoSaveStatus}
        </div>
      )}

      {showPreview ? (
        <div className="post-preview">
          <div className="preview-header">
            <h1>{formData.title || "Untitled Post"}</h1>
            <p className="preview-meta">
              By {formData.author || "Anonymous"} • {new Date().toLocaleDateString()}
            </p>
          </div>
          <div className="preview-content">
            <p>{formData.content || "No content yet..."}</p>
          </div>
          {formData.tags && (
            <div className="preview-tags">
              {formData.tags.split(",").map(tag => tag.trim()).filter(tag => tag).map(tag => (
                <span key={tag} className="tag">
                  <span className="tag-icon">🏷️</span>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="post-form">
          <div className="form-group">
            <label htmlFor="title">
              Title <span className="required">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter an engaging title..."
              className={errors.title ? "error" : ""}
              required
            />
            <div className="form-help">
              <span className={`char-count ${getCharacterCountColor('title')}`}>
                {getCharacterCount('title')}/{limits.title}
              </span>
              {errors.title && <span className="error-message">{errors.title}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="author">
              Author <span className="required">*</span>
            </label>
            <input
              id="author"
              name="author"
              type="text"
              value={formData.author}
              onChange={handleChange}
              placeholder="Enter your name..."
              className={errors.author ? "error" : ""}
              required
            />
            <div className="form-help">
              <span className={`char-count ${getCharacterCountColor('author')}`}>
                {getCharacterCount('author')}/{limits.author}
              </span>
              {errors.author && <span className="error-message">{errors.author}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="content">
              Content <span className="required">*</span>
            </label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your amazing post content here..."
              className={errors.content ? "error" : ""}
              required
              rows="15"
            />
            <div className="form-help">
              <span className={`char-count ${getCharacterCountColor('content')}`}>
                {getCharacterCount('content')}/{limits.content}
              </span>
              {errors.content && <span className="error-message">{errors.content}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags</label>
            <input
              id="tags"
              name="tags"
              type="text"
              value={formData.tags}
              onChange={handleChange}
              placeholder="react, tutorial, web-development (comma-separated)"
            />
            <div className="form-help">
              <span className={`char-count ${getCharacterCountColor('tags')}`}>
                {getCharacterCount('tags')}/{limits.tags}
              </span>
              <span className="help-text">Separate tags with commas</span>
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="loading-spinner"></span>
                  Publishing...
                </>
              ) : (
                <>
                  <span className="btn-icon">📤</span>
                  Publish Post
                </>
              )}
            </button>
            <button 
              type="button" 
              onClick={() => navigate("/posts")}
              className="cancel-button"
            >
              <span className="btn-icon">❌</span>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
