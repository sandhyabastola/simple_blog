import React, { useState } from "react";

function BlogForm({ onSave, onCancel, blog }) {
  const [title, setTitle] = useState(blog ? blog.title : "");
  const [content, setContent] = useState(blog ? blog.content : "");
  const [author, setAuthor] = useState(blog ? blog.author : "");

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) {
      alert("Title and Content are required!");
      return;
    }
    onSave(
      {
        title,
        content,
        author,
      },
      blog ? blog.id : null
    );
  };

  return (
    <div className="container">
      <h1>{blog ? "Edit Blog" : "Create Blog"}</h1>
      <input
        type="text"
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Author (optional)"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <textarea
        placeholder="Blog Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />
      <div className="actions">
        <button onClick={handleSubmit}>{blog ? "Update" : "Save"}</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}

export default BlogForm;
