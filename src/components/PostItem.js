import React, { useState } from "react";

export default function PostItem({ post, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [body, setBody] = useState(post.body);

  const handleSave = () => {
    onUpdate(post.id, { ...post, title, body });
    setIsEditing(false);
  };

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        {isEditing ? (
          <>
            <input
              className="form-control mb-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="form-control mb-2"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <button className="btn btn-success btn-sm me-2" onClick={handleSave}>
             Save
            </button>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <h5 className="card-title">{post.title}</h5>
            <p className="card-text">{post.body}</p>
            <button
              className="btn btn-warning btn-sm me-2"
              onClick={() => setIsEditing(true)}
            >
             Edit
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(post.id)}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}
