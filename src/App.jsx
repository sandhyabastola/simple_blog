// src/App.jsx
import React, { useState, useEffect } from "react";
import BlogList from "./components/BlogList";
import BlogView from "./components/BlogView";
import BlogForm from "./components/BlogForm";

const initialBlogs = [
  {
    id: 1,
    title: "Getting Started with React and Vite",
    content: "Vite is an incredibly fast build tool that makes React development a breeze. In this post, I'll walk you through setting up a new React project with Vite and explore some of its amazing features that make it so popular among developers.",
    author: "Alex Johnson",
    createdAt: "2025-09-01T10:00:00.000Z",
    updatedAt: "2025-09-01T10:00:00.000Z"
  },
  {
    id: 2,
    title: "Understanding React Hooks",
    content: "React Hooks revolutionized how we write React components. useState, useEffect, and custom hooks provide powerful ways to manage state and side effects in functional components. Let's dive deep into how they work and when to use them.",
    author: "Sarah Chen",
    createdAt: "2025-09-02T14:30:00.000Z",
    updatedAt: "2025-09-02T14:30:00.000Z"
  },
  {
    id: 3,
    title: "CSS-in-JS vs Tailwind CSS",
    content: "The styling landscape in React has evolved significantly. Should you use CSS-in-JS solutions like styled-components, or utility-first frameworks like Tailwind? Here's my take after using both extensively in production applications.",
    author: "Mike Rodriguez",
    createdAt: "2025-09-03T09:45:00.000Z",
    updatedAt: "2025-09-03T09:45:00.000Z"
  },
  {
    id: 4,
    title: "How to Manage State in Large React Apps",
    content: "State management is crucial for complex React applications. In this blog, we'll compare Redux, Context API, and Zustand, discussing their pros, cons, and best use cases for scaling your app efficiently.",
    author: "Emily Davis",
    createdAt: "2025-09-04T12:15:00.000Z",
    updatedAt: "2025-09-04T12:15:00.000Z"
  },
  {
    id: 5,
    title: "Optimizing React Performance",
    content: "React apps can slow down if not optimized properly. This post covers techniques like memoization, lazy loading, code splitting, and using React Profiler to ensure your application stays fast and responsive.",
    author: "James Lee",
    createdAt: "2025-09-05T08:00:00.000Z",
    updatedAt: "2025-09-05T08:00:00.000Z"
  }
];

function App() {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [page, setPage] = useState("home");
  const [selectedId, setSelectedId] = useState(null);

  // Load blogs from LocalStorage or initialize
  useEffect(() => {
    const saved = localStorage.getItem("blogs");
    if (saved) {
      setBlogs(JSON.parse(saved));
    } else {
      localStorage.setItem("blogs", JSON.stringify(initialBlogs));
      setBlogs(initialBlogs);
    }
  }, []);

  // Save blogs to LocalStorage whenever they change
  useEffect(() => {
    localStorage.setItem("blogs", JSON.stringify(blogs));
  }, [blogs]);

  // Create blog
  const createBlog = (data) => {
    const newBlog = {
      id: blogs.length > 0 ? Math.max(...blogs.map((b) => b.id)) + 1 : 1,
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: null,
    };
    setBlogs([newBlog, ...blogs]);
    setPage("home");
  };

  // Update blog
  const updateBlog = (id, data) => {
    setBlogs(
      blogs.map((b) =>
        b.id === id ? { ...b, ...data, updatedAt: new Date().toISOString() } : b
      )
    );
    setSelectedId(id);
    setPage("view");
  };

  // Delete blog
  const deleteBlog = (id) => {
    setBlogs(blogs.filter((b) => b.id !== id));
    setPage("home");
  };

  const currentBlog = blogs.find((b) => b.id === selectedId);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {page === "home" && (
        <BlogList
          blogs={blogs}
          onView={(id) => {
            setSelectedId(id);
            setPage("view");
          }}
          onCreate={() => setPage("create")}
        />
      )}

      {page === "view" && currentBlog && (
        <BlogView
          blog={currentBlog}
          onBack={() => setPage("home")}
          onEdit={(id) => {
            setSelectedId(id);
            setPage("edit");
          }}
          onDelete={deleteBlog}
        />
      )}

      {page === "create" && (
        <BlogForm onSave={createBlog} onCancel={() => setPage("home")} />
      )}

      {page === "edit" && currentBlog && (
        <BlogForm
          blog={currentBlog}
          onSave={updateBlog}
          onCancel={() => setPage("view")}
        />
      )}
    </div>
  );
}

export default App;
