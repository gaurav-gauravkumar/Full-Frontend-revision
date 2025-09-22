import React from "react";
import type { Post } from "../services/api";

const PostCard: React.FC<{ post: Post }> = ({ post }) => (
  <div
    style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}
  >
    <h3>{post.title}</h3>
    <p>{post.body}</p>
  </div>
);

export default PostCard;
