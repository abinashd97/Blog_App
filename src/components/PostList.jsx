import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useBlog } from "../context/BlogContext";

export default function PostList() {
  const { posts, deletePost } = useBlog();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAuthor, setSelectedAuthor] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [viewMode, setViewMode] = useState("grid");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Get unique authors and tags
  const authors = [...new Set(posts.map(post => post.author))];
  const allTags = [...new Set(posts.flatMap(post => post.tags))];

  // Filter and sort posts
  const filteredPosts = posts
    .filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesAuthor = selectedAuthor === "" || post.author === selectedAuthor;
      const matchesTag = selectedTag === "" || post.tags.includes(selectedTag);
      return matchesSearch && matchesAuthor && matchesTag;
    })
    .sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case "title":
          comparison = a.title.localeCompare(b.title);
          break;
        case "author":
          comparison = a.author.localeCompare(b.author);
          break;
        case "date":
          comparison = new Date(a.date) - new Date(b.date);
          break;
        default:
          comparison = 0;
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      deletePost(id);
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedAuthor("");
    setSelectedTag("");
  };

  return (
    <div className={`post-list ${isVisible ? 'fade-in' : ''}`}>
      <div className="post-list-header">
        <div className="header-left">
          <h2 className="section-title">
            <span className="title-icon">📝</span>
            All Posts ({filteredPosts.length})
          </h2>
          <p className="subtitle">Discover and manage your blog posts</p>
        </div>
        
        <div className="view-controls">
          <button 
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <span className="view-icon">⊞</span>
            Grid
          </button>
          <button 
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <span className="view-icon">☰</span>
            List
          </button>
        </div>
      </div>

      <div className="filters-section">
        <div className="search-filters">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-controls">
            <select
              value={selectedAuthor}
              onChange={(e) => setSelectedAuthor(e.target.value)}
              className="filter-select"
            >
              <option value="">All Authors</option>
              {authors.map(author => (
                <option key={author} value={author}>{author}</option>
              ))}
            </select>

            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="filter-select"
            >
              <option value="">All Tags</option>
              {allTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="date">Sort by Date</option>
              <option value="title">Sort by Title</option>
              <option value="author">Sort by Author</option>
            </select>

            <button
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              className="sort-btn"
            >
              {sortOrder === "asc" ? "↑" : "↓"}
            </button>
          </div>
        </div>

        {(searchTerm || selectedAuthor || selectedTag) && (
          <div className="active-filters">
            <span className="filter-label">Active filters:</span>
            {searchTerm && <span className="filter-tag">Search: "{searchTerm}"</span>}
            {selectedAuthor && <span className="filter-tag">Author: {selectedAuthor}</span>}
            {selectedTag && <span className="filter-tag">Tag: {selectedTag}</span>}
            <button onClick={clearFilters} className="clear-filters-btn">
              Clear All
            </button>
          </div>
        )}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="no-posts">
          <div className="no-posts-icon">📭</div>
          <h3>No posts found</h3>
          <p>Try adjusting your search criteria or create a new post!</p>
          <Link to="/new" className="create-post-btn">
            <span>Create New Post</span>
            <i className="plus-icon">+</i>
          </Link>
        </div>
      ) : (
        <div className={`posts-container ${viewMode}`}>
          {filteredPosts.map((post, index) => (
            <div 
              key={post.id} 
              className={`post-card interactive-card ${viewMode}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="card-header">
                <h3>{post.title}</h3>
                <div className="card-actions">
                  <Link to={`/posts/${post.id}`} className="action-btn view-btn">
                    <span className="btn-icon">👁️</span>
                    View
                  </Link>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="action-btn delete-btn"
                  >
                    <span className="btn-icon">🗑️</span>
                    Delete
                  </button>
                </div>
              </div>
              
              <div className="card-content">
                <p className="post-meta">
                  <span className="meta-icon">👤</span>
                  By {post.author} • {new Date(post.date).toLocaleDateString()}
                </p>
                <p className="post-excerpt">
                  {post.content.substring(0, viewMode === 'list' ? 200 : 150)}...
                </p>
                <div className="post-tags">
                  {post.tags.map(tag => (
                    <span key={tag} className="tag">
                      <span className="tag-icon">🏷️</span>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
