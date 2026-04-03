import { useEffect } from "react";
import { usePostsStore } from "../store/postsStore";
export default function Posts() {
  const {posts, loading, error, fetchPosts} = usePostsStore();
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      {posts.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}