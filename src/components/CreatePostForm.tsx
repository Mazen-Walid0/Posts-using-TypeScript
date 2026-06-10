import React, { useEffect, useState } from "react";
import type Post from "../models/post.interface";

interface CreatePostFormProps {
  posts: Post[];
  addPost: (newPost: Post) => void;
}

export default function CreatePostForm({
  addPost,
  posts,
}: CreatePostFormProps) {
  useEffect(() => {
    console.log("In CreatePostForm: " + posts.length);
    console.log(
      "In CreatePostForm: " + Math.max(...posts.map((post) => post.id)),
    );
  }, [posts]);

  const newId =
    posts.length > 0 ? Math.max(...posts.map((post) => post.id)) + 1 : 1;

  const newUserId =
    posts.length > 0 ? Math.max(...posts.map((post) => post.userId)) + 1 : 1;
  const [title, setTitle] = useState<string>("");
  const [body, setBody] = useState<string>("");
  // Form Submit Handler
  const formSubmitHandler = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    addPost({ title, body, userId: newUserId, id: newId });
    setTitle("");
    setBody("");
  };

  return (
    <form className="bg-primary p-3 mb-3 rounded" onSubmit={formSubmitHandler}>
      <div className="mb-3 d-flex align-items-center justify-content-between gap-3">
        <input
          type="text"
          className="form-control"
          placeholder="Post Title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="mb-3 d-flex align-items-center justify-content-between gap-3">
        <input
          type="text"
          className="form-control"
          placeholder="Post Body"
          required
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-dark btn-lg w-100">
        Add Post
      </button>
    </form>
  );
}
