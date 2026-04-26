import { MdDelete } from "react-icons/md";
import { PostList } from "../store/post-list-store";
import { useContext } from "react";
const Post = ({ post }) => {
  const { deletePost } = useContext(PostList);

  return (
    <div className="card" style={{ width: "30rem" }}>
      <span
        class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
        onClick={() => deletePost(post.id)}
      >
        <MdDelete></MdDelete>
      </span>
      <img src="..." className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title">{post.title}</h5>
        <p className="card-text">{post.body}</p>
        {post.tags.map((tag) => (
          <span class="badge text-bg-primary tags">{tag}</span>
        ))}
      </div>
      <div class="alert alert-success" style={{ margin: "10px" }} role="alert">
        This post reacted by {post.reaction} peples
      </div>
    </div>
  );
};
export default Post;
