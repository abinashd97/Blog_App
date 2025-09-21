import React, { useState, useEffect } from "react";
import { useBlog } from "../context/BlogContext";
import { Link } from "react-router-dom";

export default function Home() {
  const { posts } = useBlog();
  const recentPosts = posts.slice(0, 3);
  const [animatedStats, setAnimatedStats] = useState({
    totalPosts: 0,
    authors: 0,
    tags: 0
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Animate stats counters
    const animateCounters = () => {
      const totalPosts = posts.length;
      const authors = new Set(posts.map(post => post.author)).size;
      const tags = posts.reduce((acc, post) => acc + post.tags.length, 0);

      let currentPosts = 0;
      let currentAuthors = 0;
      let currentTags = 0;

      const interval = setInterval(() => {
        if (currentPosts < totalPosts) currentPosts++;
        if (currentAuthors < authors) currentAuthors++;
        if (currentTags < tags) currentTags++;

        setAnimatedStats({
          totalPosts: currentPosts,
          authors: currentAuthors,
          tags: currentTags
        });

        if (currentPosts >= totalPosts && currentAuthors >= authors && currentTags >= tags) {
          clearInterval(interval);
        }
      }, 100);
    };

    const timer = setTimeout(animateCounters, 500);
    return () => clearTimeout(timer);
  }, [posts]);

  return (
    <div className={`home ${isVisible ? 'fade-in' : ''}`}>
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="gradient-text">Welcome to Our Blog</span>
          </h1>
          <p className="hero-subtitle">
            Discover amazing stories, insights, and tutorials about React and web development.
          </p>
          <div className="hero-buttons">
            <Link to="/posts" className="cta-button primary">
              <span>Explore Posts</span>
              <i className="arrow-icon">→</i>
            </Link>
            <Link to="/new" className="cta-button secondary">
              <span>Write a Post</span>
              <i className="plus-icon">+</i>
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-elements">
            <div className="floating-card">📝</div>
            <div className="floating-card">💻</div>
            <div className="floating-card">🚀</div>
          </div>
        </div>
      </div>
      
      <div className="recent-posts">
        <h2 className="section-title">
          <span className="title-icon">📚</span>
          Recent Posts
        </h2>
        <div className="posts-grid">
          {recentPosts.map((post, index) => (
            <div 
              key={post.id} 
              className="post-card interactive-card"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="card-header">
                <h3>{post.title}</h3>
                <div className="card-badge">
                  <span className="badge-icon">📄</span>
                </div>
              </div>
              <p className="post-meta">
                <span className="author-icon">👤</span>
                By {post.author} • {new Date(post.date).toLocaleDateString()}
              </p>
              <p className="post-excerpt">
                {post.content.substring(0, 100)}...
              </p>
              <div className="post-tags">
                {post.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="tag">
                    <span className="tag-icon">🏷️</span>
                    {tag}
                  </span>
                ))}
                {post.tags.length > 3 && (
                  <span className="tag more-tags">+{post.tags.length - 3} more</span>
                )}
              </div>
              <Link to={`/posts/${post.id}`} className="read-more">
                <span>Read More</span>
                <i className="arrow-icon">→</i>
              </Link>
            </div>
          ))}
        </div>
      </div>
      
      <div className="stats">
        <div className="stat-item animated-stat">
          <div className="stat-icon">📊</div>
          <h3 className="counter">{animatedStats.totalPosts}</h3>
          <p>Total Posts</p>
        </div>
        <div className="stat-item animated-stat">
          <div className="stat-icon">👥</div>
          <h3 className="counter">{animatedStats.authors}</h3>
          <p>Authors</p>
        </div>
        <div className="stat-item animated-stat">
          <div className="stat-icon">🏷️</div>
          <h3 className="counter">{animatedStats.tags}</h3>
          <p>Tags</p>
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-title">
          <span className="title-icon">✨</span>
          What You Can Do
        </h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✍️</div>
            <h3>Create Posts</h3>
            <p>Write and publish your own blog posts with rich content and tags.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Search & Filter</h3>
            <p>Find posts quickly with our advanced search and filtering system.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✏️</div>
            <h3>Edit Content</h3>
            <p>Update your posts anytime with our inline editing capabilities.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
