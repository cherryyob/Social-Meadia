import { useContext, useRef } from "react";
import { PostList } from "../store/post-list-store";

const CreatePost = () => {
  const { addPost } = useContext(PostList);
  const useTitle = useRef();
  const useBody = useRef();
  const useReaction = useRef();
  const useUserId = useRef();
  const useTags = useRef();

  const postComplited = (event) => {
    event.preventDefault();
    const userTitle = useTitle.current.value;
    const userBody = useBody.current.value;
    const userReaction = useReaction.current.value;
    const userId = useUserId.current.value;
    const userTags = useTags.current.value.split(" ");
    addPost(userTitle, userBody, userReaction, userId, userTags);
    useTitle.current.value = "";
    useBody.current.value = "";
    useReaction.current.value = "";
    useUserId.current.value = "";
    useTags.current.value = "";
  };

  return (
    <form className="form" onSubmit={postComplited}>
      <div className="mb-3">
        <label htmlFor="title" className="form-label">
          Post Title
        </label>
        <input type="text" ref={useTitle} className="form-control" id="title" />
      </div>
      <div className="mb-3">
        <label htmlFor="body" className="form-label">
          Post Containt
        </label>
        <textarea
          name="body"
          type="text"
          rows="4"
          ref={useBody}
          className="form-control"
          id="body"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="reaction" className="form-label">
          Reactions
        </label>
        <input
          ref={useReaction}
          name="reaction"
          type="number"
          className="form-control"
          id="reaction"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="user-id" className="form-label">
          User-Id
        </label>
        <input
          ref={useUserId}
          name="user-id"
          type="id"
          className="form-control"
          id="user-id"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="user-id" className="form-label">
          Tags
        </label>
        <input
          ref={useTags}
          name="tags"
          type="text"
          className="form-control"
          id="tags"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Post
      </button>
    </form>
  );
};

export default CreatePost;
