import React from "react";
import PostItem from "./PostItem";

export default function PostList({ posts, onDelete, onUpdate }) {
  return (
    <div className="row mt-4">
      {posts.map((post) => (
        <div className="col-md-4 mb-3" key={post.id}>
          <PostItem post={post} onDelete={onDelete} onUpdate={onUpdate} />
        </div>
      ))}
    </div>
  );
}
