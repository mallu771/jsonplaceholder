import React, { useEffect, useState } from "react";
import CreatePost from "../components/CreatePost";
import PostList from "../components/PostList";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  const handleAdd = (post) => {
    const newPost = { ...post, id: Date.now() };
    setPosts([newPost, ...posts]);
  };

  const handleDelete = (id) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  const handleUpdate = (id, updatedPost) => {
    setPosts(posts.map((p) => (p.id === id ? updatedPost : p)));
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Blog App</h1>

      <CreatePost onAdd={handleAdd} />

      <hr />

      <PostList posts={posts} onDelete={handleDelete} onUpdate={handleUpdate} />
    </div>
  );
}
