import React from "react";

function BlogList({ blogs, onView, onCreate }) {
  return (
    <div className="container">
      <div className="header">
        <h1>My Blog</h1>
        <button onClick={onCreate}>+ Create Blog</button>
      </div>

      {blogs.length === 0 ? (
        <p>No blogs yet. Start writing!</p>
      ) : (
        <div className="blog-list">
          {blogs.map((blog) => (
            <div key={blog.id} className="blog-card">
              <h2>{blog.title}</h2>
              <p>
                By <strong>{blog.author || "Anonymous"}</strong> on{" "}
                {new Date(blog.createdAt).toLocaleString()}
              </p>
              <button onClick={() => onView(blog.id)}>Read More</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BlogList;
