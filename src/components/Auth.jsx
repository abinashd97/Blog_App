import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBlog } from "../context/BlogContext";

export default function Auth() {
  const navigate = useNavigate();
  const { login, register, currentUser, logout } = useBlog();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    name: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      if (isLogin) {
        // Simulate login
        const user = { id: 1, username: formData.username, name: "Admin User", avatar: "👨‍💻", role: "admin" };
        login(user);
        navigate("/");
      } else {
        // Simulate register
        const newUser = {
          username: formData.username,
          email: formData.email,
          name: formData.name,
          avatar: "👤"
        };
        register(newUser);
        navigate("/");
      }
    } catch (error) {
      setErrors({ general: "Authentication failed. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }
    
    if (!isLogin && !formData.email.trim()) {
      newErrors.email = "Email is required";
    }
    
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    if (!isLogin && !formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  if (currentUser) {
    return (
      <div className="auth-container">
        <div className="user-profile">
          <div className="profile-header">
            <div className="avatar-large">{currentUser.avatar}</div>
            <div className="user-info">
              <h2>{currentUser.name}</h2>
              <p className="username">@{currentUser.username}</p>
              <p className="role">{currentUser.role}</p>
            </div>
          </div>
          
          <div className="profile-stats">
            <div className="stat-item">
              <span className="stat-number">12</span>
              <span className="stat-label">Posts</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">156</span>
              <span className="stat-label">Comments</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2.4k</span>
              <span className="stat-label">Likes</span>
            </div>
          </div>
          
          <div className="profile-actions">
            <button className="edit-profile-btn">
              <span className="btn-icon">✏️</span>
              Edit Profile
            </button>
            <button onClick={logout} className="logout-btn">
              <span className="btn-icon">🚪</span>
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="auth-title">
            {isLogin ? "Welcome Back" : "Join Our Community"}
          </h2>
          <p className="auth-subtitle">
            {isLogin 
              ? "Sign in to access your account" 
              : "Create an account to start blogging"
            }
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={errors.name ? "error" : ""}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter username"
              className={errors.username ? "error" : ""}
            />
            {errors.username && <span className="error-message">{errors.username}</span>}
          </div>

          {!isLogin && (
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={errors.email ? "error" : ""}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className={errors.password ? "error" : ""}
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          {errors.general && (
            <div className="error-banner">
              <span className="error-icon">⚠️</span>
              {errors.general}
            </div>
          )}

          <button 
            type="submit" 
            className="auth-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="loading-spinner"></span>
                {isLogin ? "Signing In..." : "Creating Account..."}
              </>
            ) : (
              <>
                <span className="btn-icon">
                  {isLogin ? "🔑" : "📝"}
                </span>
                {isLogin ? "Sign In" : "Create Account"}
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button 
              onClick={() => {
                setIsLogin(!isLogin);
                setFormData({ username: "", email: "", password: "", name: "" });
                setErrors({});
              }}
              className="toggle-auth-btn"
            >
              {isLogin ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </div>

        <div className="social-auth">
          <p className="social-divider">Or continue with</p>
          <div className="social-buttons">
            <button className="social-btn google">
              <span className="social-icon">🔍</span>
              Google
            </button>
            <button className="social-btn github">
              <span className="social-icon">🐙</span>
              GitHub
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 