import type { JSX } from "react/jsx-runtime";
import type Post from "./models/post.interface";
import PostItem from "./components/PostItem";
import { useEffect, useState } from "react";
import PostAPICall from "./apiCalls/postapiCall";
import CreatePostForm from "./components/CreatePostForm";

const postApiCall = new PostAPICall();

export default function App(): JSX.Element {
  const [posts, setPosts] = useState<Post[]>([]);
  useEffect(() => {
    console.log("In App: " + posts.length);
    console.log("In App: " + Math.max(...posts.map((post) => post.id)));
  }, [posts]);

  // Fetch Posts
  const fetchPosts = async () => {
    const result: Post[] = await postApiCall.getAllPosts();
    setPosts(result);
  };

  // Delete Post
  const deletePost = async (postId: number) => {
    await postApiCall.removePost(postId);
    setPosts(posts.filter((p) => p.id !== postId));
  };

  // Add Post
  const addPost = async (newPost: Post) => {
    const result: Post = await postApiCall.createPost(newPost);
    setPosts([{ ...result, id: newPost.id, userId: newPost.userId }, ...posts]);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="container my-4">
      <CreatePostForm addPost={addPost} posts={posts} />
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Post ID</th>
            <th>Post Title</th>
            <th>Post Body</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <PostItem post={post} key={post.id} deletePost={deletePost} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
