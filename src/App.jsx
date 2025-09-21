import React from "react";
import { BlogProvider } from "./context/BlogContext";
import Dashboard from "./components/Dashboard";
import { BrowserRouter } from "react-router-dom";
import  "./App.css";

function App() {
  return (
    <BlogProvider>
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    </BlogProvider>
  );
}

export default App;
