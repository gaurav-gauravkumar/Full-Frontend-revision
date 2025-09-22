import React from "react";
import { useGetPostsQuery } from "../services/api";
import PostCard from "../components/PostCard";

const Feed: React.FC = () => {
  const { data: posts, isLoading } = useGetPostsQuery();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Feed</h2>
      {posts?.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default Feed;
