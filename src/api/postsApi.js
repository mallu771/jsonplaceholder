const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

export const getPosts = async () => {
  const res = await fetch(`${BASE_URL}?_limit=3`);
  return res.json();
};

export const createPost = async (post) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  });
  return res.json();
};

export const deletePost = async (id) => {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  return id;
};
