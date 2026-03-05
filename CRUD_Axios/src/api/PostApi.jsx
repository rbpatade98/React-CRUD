import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com"
});

// GET posts
export const getPost = () => {
  return api.get("/posts");
};

// DELETE post
export const deletePost = (id) => {
  return api.delete(`/posts/${id}`);
};

// POST new data
export const PostData = (post) => {
  return api.post("/posts", post);
};

// UPDATE data
export const updateData = (id, post) => {
  return api.put(`/posts/${id}`, post);
};