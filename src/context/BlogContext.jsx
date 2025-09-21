import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Enhanced initial state
const initialState = {
  // User management
  currentUser: null,
  users: [
    { id: 1, username: 'admin', name: 'Admin User', email: 'admin@blog.com', avatar: '👨‍💻', role: 'admin' },
    { id: 2, username: 'developer', name: 'John Developer', email: 'john@blog.com', avatar: '👩‍💻', role: 'author' },
    { id: 3, username: 'writer', name: 'Sarah Writer', email: 'sarah@blog.com', avatar: '✍️', role: 'author' }
  ],
  
  // Enhanced posts with more metadata
  posts: [
    {
      id: 1,
      title: "Welcome to Our Advanced Blog",
      content: "This is our first blog post. Welcome to our amazing blog where we share interesting stories and insights. This post demonstrates the rich features of our blogging platform.",
      excerpt: "Welcome to our amazing blog where we share interesting stories and insights...",
      author: 1,
      category: "introduction",
      status: "published",
      featured: true,
      date: "2024-01-15",
      tags: ["welcome", "introduction", "blog"],
      likes: 15,
      views: 120,
      readTime: 3,
      image: "https://picsum.photos/800/400?random=1"
    },
    {
      id: 2,
      title: "Mastering React Router with Advanced Patterns",
      content: "React Router is a powerful library for handling navigation in React applications. It provides declarative routing that makes it easy to create single-page applications with multiple views. In this comprehensive guide, we'll explore advanced patterns and best practices.",
      excerpt: "Explore advanced React Router patterns and best practices for modern web applications...",
      author: 2,
      category: "tutorial",
      status: "published",
      featured: true,
      date: "2024-01-16",
      tags: ["react", "routing", "tutorial", "javascript"],
      likes: 28,
      views: 340,
      readTime: 8,
      image: "https://picsum.photos/800/400?random=2"
    },
    {
      id: 3,
      title: "State Management with Modern React Hooks",
      content: "React hooks provide a way to use state and other React features without writing a class. useState and useEffect are the most commonly used hooks for state management. We'll dive deep into custom hooks and advanced patterns.",
      excerpt: "Deep dive into React hooks, custom hooks, and advanced state management patterns...",
      author: 2,
      category: "tutorial",
      status: "published",
      featured: false,
      date: "2024-01-17",
      tags: ["react", "hooks", "state", "javascript"],
      likes: 42,
      views: 520,
      readTime: 12,
      image: "https://picsum.photos/800/400?random=3"
    },
    {
      id: 4,
      title: "Building Scalable Web Applications",
      content: "Scalability is crucial for modern web applications. Learn about architecture patterns, performance optimization, and best practices for building applications that can handle millions of users.",
      excerpt: "Learn about architecture patterns and performance optimization for scalable web apps...",
      author: 3,
      category: "architecture",
      status: "published",
      featured: false,
      date: "2024-01-18",
      tags: ["architecture", "scalability", "performance", "web"],
      likes: 35,
      views: 280,
      readTime: 15,
      image: "https://picsum.photos/800/400?random=4"
    }
  ],
  
  // Comments system
  comments: [
    { id: 1, postId: 1, author: 2, content: "Great introduction! Looking forward to more content.", date: "2024-01-15T10:30:00Z", likes: 3 },
    { id: 2, postId: 1, author: 3, content: "Welcome to the community!", date: "2024-01-15T11:15:00Z", likes: 1 },
    { id: 3, postId: 2, author: 1, content: "Excellent tutorial on React Router!", date: "2024-01-16T09:45:00Z", likes: 5 },
    { id: 4, postId: 2, author: 3, content: "This helped me understand routing much better.", date: "2024-01-16T14:20:00Z", likes: 2 },
    { id: 5, postId: 3, author: 1, content: "Very comprehensive guide on hooks!", date: "2024-01-17T16:30:00Z", likes: 4 }
  ],
  
  // Categories
  categories: [
    { id: "introduction", name: "Introduction", color: "#667eea", icon: "🚀" },
    { id: "tutorial", name: "Tutorials", color: "#28a745", icon: "📚" },
    { id: "architecture", name: "Architecture", color: "#ffc107", icon: "🏗️" },
    { id: "news", name: "News", color: "#dc3545", icon: "📰" },
    { id: "tips", name: "Tips & Tricks", color: "#17a2b8", icon: "💡" }
  ],
  
  // UI state
  loading: false,
  error: null,
  filters: {
    category: "",
    author: "",
    tags: [],
    status: "all",
    featured: false,
    search: ""
  },
  sortBy: "date",
  sortOrder: "desc",
  viewMode: "grid"
};

// Enhanced action types
const ACTIONS = {
  // User actions
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  REGISTER: 'REGISTER',
  
  // Post actions
  ADD_POST: 'ADD_POST',
  UPDATE_POST: 'UPDATE_POST',
  DELETE_POST: 'DELETE_POST',
  LIKE_POST: 'LIKE_POST',
  VIEW_POST: 'VIEW_POST',
  
  // Comment actions
  ADD_COMMENT: 'ADD_COMMENT',
  UPDATE_COMMENT: 'UPDATE_COMMENT',
  DELETE_COMMENT: 'DELETE_COMMENT',
  LIKE_COMMENT: 'LIKE_COMMENT',
  
  // UI actions
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_FILTERS: 'SET_FILTERS',
  SET_SORT: 'SET_SORT',
  SET_VIEW_MODE: 'SET_VIEW_MODE',
  
  // Category actions
  ADD_CATEGORY: 'ADD_CATEGORY',
  UPDATE_CATEGORY: 'UPDATE_CATEGORY',
  DELETE_CATEGORY: 'DELETE_CATEGORY'
};

// Enhanced reducer
function blogReducer(state, action) {
  switch (action.type) {
    // User management
    case ACTIONS.LOGIN:
      return {
        ...state,
        currentUser: action.payload
      };
    
    case ACTIONS.LOGOUT:
      return {
        ...state,
        currentUser: null
      };
    
    case ACTIONS.REGISTER:
      return {
        ...state,
        users: [...state.users, action.payload],
        currentUser: action.payload
      };
    
    // Post management
    case ACTIONS.ADD_POST:
      return {
        ...state,
        posts: [...state.posts, { ...action.payload, id: Date.now() }]
      };
    
    case ACTIONS.UPDATE_POST:
      return {
        ...state,
        posts: state.posts.map(post => 
          post.id === action.payload.id ? action.payload : post
        )
      };
    
    case ACTIONS.DELETE_POST:
      return {
        ...state,
        posts: state.posts.filter(post => post.id !== action.payload),
        comments: state.comments.filter(comment => comment.postId !== action.payload)
      };
    
    case ACTIONS.LIKE_POST:
      return {
        ...state,
        posts: state.posts.map(post => 
          post.id === action.payload ? { ...post, likes: post.likes + 1 } : post
        )
      };
    
    case ACTIONS.VIEW_POST:
      return {
        ...state,
        posts: state.posts.map(post => 
          post.id === action.payload ? { ...post, views: post.views + 1 } : post
        )
      };
    
    // Comment management
    case ACTIONS.ADD_COMMENT:
      return {
        ...state,
        comments: [...state.comments, { ...action.payload, id: Date.now() }]
      };
    
    case ACTIONS.UPDATE_COMMENT:
      return {
        ...state,
        comments: state.comments.map(comment => 
          comment.id === action.payload.id ? action.payload : comment
        )
      };
    
    case ACTIONS.DELETE_COMMENT:
      return {
        ...state,
        comments: state.comments.filter(comment => comment.id !== action.payload)
      };
    
    case ACTIONS.LIKE_COMMENT:
      return {
        ...state,
        comments: state.comments.map(comment => 
          comment.id === action.payload ? { ...comment, likes: comment.likes + 1 } : comment
        )
      };
    
    // UI management
    case ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };
    
    case ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload
      };
    
    case ACTIONS.SET_FILTERS:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload }
      };
    
    case ACTIONS.SET_SORT:
      return {
        ...state,
        sortBy: action.payload.sortBy,
        sortOrder: action.payload.sortOrder
      };
    
    case ACTIONS.SET_VIEW_MODE:
      return {
        ...state,
        viewMode: action.payload
      };
    
    // Category management
    case ACTIONS.ADD_CATEGORY:
      return {
        ...state,
        categories: [...state.categories, action.payload]
      };
    
    case ACTIONS.UPDATE_CATEGORY:
      return {
        ...state,
        categories: state.categories.map(cat => 
          cat.id === action.payload.id ? action.payload : cat
        )
      };
    
    case ACTIONS.DELETE_CATEGORY:
      return {
        ...state,
        categories: state.categories.filter(cat => cat.id !== action.payload)
      };
    
    default:
      return state;
  }
}

// Create context
const BlogContext = createContext();

// Enhanced provider component
export function BlogProvider({ children }) {
  const [state, dispatch] = useReducer(blogReducer, initialState);

  // User actions
  const login = (user) => {
    dispatch({ type: ACTIONS.LOGIN, payload: user });
  };

  const logout = () => {
    dispatch({ type: ACTIONS.LOGOUT });
  };

  const register = (userData) => {
    const newUser = {
      id: Date.now(),
      ...userData,
      role: 'user'
    };
    dispatch({ type: ACTIONS.REGISTER, payload: newUser });
  };

  // Post actions
  const addPost = (post) => {
    const newPost = {
      ...post,
      author: state.currentUser?.id || 1,
      date: new Date().toISOString().split('T')[0],
      likes: 0,
      views: 0,
      status: 'published',
      featured: false
    };
    dispatch({ type: ACTIONS.ADD_POST, payload: newPost });
  };

  const updatePost = (post) => {
    dispatch({ type: ACTIONS.UPDATE_POST, payload: post });
  };

  const deletePost = (id) => {
    dispatch({ type: ACTIONS.DELETE_POST, payload: id });
  };

  const likePost = (id) => {
    dispatch({ type: ACTIONS.LIKE_POST, payload: id });
  };

  const viewPost = (id) => {
    dispatch({ type: ACTIONS.VIEW_POST, payload: id });
  };

  // Comment actions
  const addComment = (comment) => {
    const newComment = {
      ...comment,
      author: state.currentUser?.id || 1,
      date: new Date().toISOString(),
      likes: 0
    };
    dispatch({ type: ACTIONS.ADD_COMMENT, payload: newComment });
  };

  const updateComment = (comment) => {
    dispatch({ type: ACTIONS.UPDATE_COMMENT, payload: comment });
  };

  const deleteComment = (id) => {
    dispatch({ type: ACTIONS.DELETE_COMMENT, payload: id });
  };

  const likeComment = (id) => {
    dispatch({ type: ACTIONS.LIKE_COMMENT, payload: id });
  };

  // UI actions
  const setLoading = (loading) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: ACTIONS.SET_ERROR, payload: error });
  };

  const setFilters = (filters) => {
    dispatch({ type: ACTIONS.SET_FILTERS, payload: filters });
  };

  const setSort = (sortBy, sortOrder) => {
    dispatch({ type: ACTIONS.SET_SORT, payload: { sortBy, sortOrder } });
  };

  const setViewMode = (mode) => {
    dispatch({ type: ACTIONS.SET_VIEW_MODE, payload: mode });
  };

  // Utility functions
  const getPostById = (id) => {
    return state.posts.find(post => post.id === parseInt(id));
  };

  const getCommentsByPostId = (postId) => {
    return state.comments.filter(comment => comment.postId === parseInt(postId));
  };

  const getUserById = (id) => {
    return state.users.find(user => user.id === id);
  };

  const getCategoryById = (id) => {
    return state.categories.find(cat => cat.id === id);
  };

  const getFilteredPosts = () => {
    let filtered = [...state.posts];

    // Apply filters
    if (state.filters.category) {
      filtered = filtered.filter(post => post.category === state.filters.category);
    }
    if (state.filters.author) {
      filtered = filtered.filter(post => post.author === parseInt(state.filters.author));
    }
    if (state.filters.tags.length > 0) {
      filtered = filtered.filter(post => 
        state.filters.tags.some(tag => post.tags.includes(tag))
      );
    }
    if (state.filters.status !== 'all') {
      filtered = filtered.filter(post => post.status === state.filters.status);
    }
    if (state.filters.featured) {
      filtered = filtered.filter(post => post.featured);
    }
    if (state.filters.search) {
      const search = state.filters.search.toLowerCase();
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(search) ||
        post.content.toLowerCase().includes(search) ||
        post.tags.some(tag => tag.toLowerCase().includes(search))
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (state.sortBy) {
        case "title":
          comparison = a.title.localeCompare(b.title);
          break;
        case "author":
          comparison = a.author - b.author;
          break;
        case "date":
          comparison = new Date(a.date) - new Date(b.date);
          break;
        case "likes":
          comparison = a.likes - b.likes;
          break;
        case "views":
          comparison = a.views - b.views;
          break;
        default:
          comparison = 0;
      }
      return state.sortOrder === "asc" ? comparison : -comparison;
    });

    return filtered;
  };

  const value = {
    // State
    currentUser: state.currentUser,
    users: state.users,
    posts: state.posts,
    comments: state.comments,
    categories: state.categories,
    loading: state.loading,
    error: state.error,
    filters: state.filters,
    sortBy: state.sortBy,
    sortOrder: state.sortOrder,
    viewMode: state.viewMode,
    
    // Actions
    login,
    logout,
    register,
    addPost,
    updatePost,
    deletePost,
    likePost,
    viewPost,
    addComment,
    updateComment,
    deleteComment,
    likeComment,
    setLoading,
    setError,
    setFilters,
    setSort,
    setViewMode,
    
    // Utility functions
    getPostById,
    getCommentsByPostId,
    getUserById,
    getCategoryById,
    getFilteredPosts
  };

  return (
    <BlogContext.Provider value={value}>
      {children}
    </BlogContext.Provider>
  );
}

// Custom hook to use blog context
export function useBlog() {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
} 