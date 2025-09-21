import React, { useState } from "react";
import { useBlog } from "../context/BlogContext";
import Comments from "./Comments";
import NewPost from "./NewPost";
import Auth from "./Auth";

export default function Dashboard() {
  const {
    posts,
    getUserById,
    getCategoryById,
    currentUser,
    categories,
    likePost,
    viewPost,
    getCommentsByPostId,
  } = useBlog();

  // Featured post: most recent or most liked
  const featured = posts && posts.length > 0 ? [...posts].sort((a, b) => b.likes - a.likes)[0] : null;
  const [showNewPost, setShowNewPost] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [selectedPost, setSelectedPost] = useState(featured?.id || null);

  // For smooth scroll
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="dashboard-root">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1 className="dashboard-title">🌈 React Blog Dashboard</h1>
          <nav className="dashboard-nav">
            <button onClick={() => scrollTo("hero-section")}>Home</button>
            <button onClick={() => scrollTo("featured-section")}>Featured</button>
            <button onClick={() => scrollTo("posts-section")}>Posts</button>
            <button onClick={() => scrollTo("newpost-section")}>New Post</button>
            <button onClick={() => scrollTo("auth-section")}>{currentUser ? "Profile" : "👤 Sign In"}</button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero-section" className="hero-section dashboard-section fade-in">
        <div className="hero-content">
          <h2 className="bounce-in">Welcome to Your Modern Blog</h2>
          <p className="slide-in">Share your stories, learn from others, and enjoy a vibrant blogging experience!</p>
          <div className="hero-stats">
            <div className="stat-card fade-in">
              <span className="stat-icon">📝</span>
              <span className="stat-value">{posts?.length || 0}</span>
              <span className="stat-label">Posts</span>
            </div>
            <div className="stat-card fade-in">
              <span className="stat-icon">👥</span>
              <span className="stat-value">{posts ? new Set(posts.map(p => p.author)).size : 0}</span>
              <span className="stat-label">Authors</span>
            </div>
            <div className="stat-card fade-in">
              <span className="stat-icon">💬</span>
              <span className="stat-value">{posts ? posts.reduce((acc, p) => acc + (getCommentsByPostId?.(p.id)?.length || 0), 0) : 0}</span>
              <span className="stat-label">Comments</span>
            </div>
          </div>
          <button className="cta-btn" onClick={() => scrollTo("newpost-section")}>Write a Post ✍️</button>
        </div>
      </section>

      {/* Featured Post Section */}
      {featured && (
        <section id="featured-section" className="dashboard-section featured-section slide-in">
          <h2 className="section-title">Featured Post</h2>
          <div className="featured-card">
            {featured.image && <img src={featured.image} alt={featured.title} className="featured-img" />}
            <div className="featured-content">
              <div className="featured-meta">
                {(() => {
                  const cat = getCategoryById?.(featured.category);
                  const author = getUserById?.(featured.author);
                  return (
                    <div>
                      <span className="category-chip">{cat?.icon} {cat?.name || "Category"}</span>
                      <span className="author-chip">{author?.avatar || "👤"} {author?.name || "Author"}</span>
                    </div>
                  );
                })()}
              </div>
              <h3>{featured.title}</h3>
              <p>{featured.excerpt}</p>
              <div className="featured-actions">
                <button className="like-btn" onClick={() => likePost?.(featured.id)}>
                  ❤️ {featured.likes}
                </button>
                <button className="view-btn" onClick={() => setSelectedPost(featured.id)}>
                  👁️ View Details
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Posts Section */}
      <section id="posts-section" className="dashboard-section posts-section slide-in-right">
        <h2 className="section-title">All Posts</h2>
        <div className="posts-grid">
          {posts && posts.length > 0 ? posts.map((post) => {
            const cat = getCategoryById?.(post.category);
            const author = getUserById?.(post.author);
            return (
              <div key={post.id} className={`dashboard-post-card fade-in ${selectedPost === post.id ? "selected" : ""}`}>
                <div className="post-card-header">
                  <span className="category-chip">{cat?.icon} {cat?.name || "Category"}</span>
                  <span className="author-chip">{author?.avatar || "👤"} {author?.name || "Author"}</span>
                </div>
                <h3>{post.title}</h3>
                <p className="post-excerpt">{post.excerpt}</p>
                <div className="post-card-actions">
                  <button className="like-btn" onClick={() => likePost?.(post.id)}>
                    ❤️ {post.likes}
                  </button>
                  <button className="view-btn" onClick={() => setSelectedPost(post.id)}>
                    👁️ View
                  </button>
                </div>
              </div>
            );
          }) : (
            <div className="fade-in" style={{ color: 'var(--text-secondary)', padding: '2rem', textAlign: 'center', gridColumn: '1 / -1' }}>
              No posts yet.
            </div>
          )}
        </div>
      </section>

      {/* Post Details & Comments Section */}
      {selectedPost && posts && (
        <section className="dashboard-section post-details-section fade-in" id="details-section">
          <div className="post-details-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2>Post Details</h2>
              <button className="like-btn" onClick={() => setSelectedPost(null)} style={{ padding: '0.5rem 1rem', fontSize: '1.2rem' }}>×</button>
            </div>
            {(() => {
              const post = posts.find(p => p.id === selectedPost);
              if (!post) return null;
              const author = getUserById?.(post.author);
              const category = getCategoryById?.(post.category);
              return (
                <div>
                  <div className="details-meta" style={{ marginBottom: '1.5rem' }}>
                    <span className="category-chip">{category?.icon} {category?.name || "Category"}</span>
                    <span className="author-chip">{author?.avatar || "👤"} {author?.name || "Author"}</span>
                  </div>
                  <h3 style={{ marginBottom: '1rem' }}>{post.title}</h3>
                  {post.image && <img src={post.image} alt={post.title} className="details-img" />}
                  <p style={{ marginBottom: '1.5rem' }}>{post.content}</p>
                  <div className="details-stats" style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                    <span>❤️ {post.likes}</span>
                    <span>👁️ {post.views}</span>
                    <span>⏱️ {post.readTime} min</span>
                  </div>
                  <div className="details-tags" style={{ marginBottom: '2rem' }}>
                    {post.tags && post.tags.map(tag => (
                      <span key={tag} className="tag-chip">🏷️ {tag}</span>
                    ))}
                  </div>
                  <Comments postId={post.id} />
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* New Post Section */}
      <section id="newpost-section" className="dashboard-section newpost-section slide-in">
        <h2 className="section-title">Create a New Post</h2>
        <NewPost />
      </section>

      {/* Auth/Profile Section */}
      <section id="auth-section" className="dashboard-section auth-section slide-in-right">
        <h2 className="section-title">{currentUser ? "Your Profile" : "Sign In / Register"}</h2>
        <Auth />
      </section>

      {/* Floating Action Button */}
      <button className="fab" onClick={() => scrollTo("newpost-section")}>✍️</button>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>Made with <span style={{ color: "#e25555" }}>❤</span> using React | &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}