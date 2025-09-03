import React from "react";

function BlogView({ blog, onBack, onEdit, onDelete }) {
  return (
    <div className="container">
      <button onClick={onBack}>← Back</button>
      <h1>{blog.title}</h1>
      <p>
        By <strong>{blog.author || "Anonymous"}</strong>
      </p>
      <p>Created: {new Date(blog.createdAt).toLocaleString()}</p>
      {blog.updatedAt && (
        <p>Updated: {new Date(blog.updatedAt).toLocaleString()}</p>
      )}
      <p>{blog.content}</p>

      <div className="actions">
        <button onClick={() => onEdit(blog.id)}>Edit</button>
        <button onClick={() => onDelete(blog.id)}>Delete</button>
      </div>
    </div>
  );
}

export default BlogView;
