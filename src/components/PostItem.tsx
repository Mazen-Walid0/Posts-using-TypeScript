import type Post from "../models/post.interface";

interface PostProps {
  post: Post;
  deletePost: (postId: number) => void;
}
export default function PostItem({ post, deletePost }: PostProps) {
  return (
    <tr>
      <td>{post.id}</td>
      <td>{post.title}</td>
      <td>{post.body}</td>
      <td>
        <button className="btn btn-danger" onClick={() => deletePost(post.id)}>
          Delete Post
        </button>
      </td>
    </tr>
  );
}
