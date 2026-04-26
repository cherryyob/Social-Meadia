import Post from "./Post";
import { PostList as postListData } from "../store/post-list-store";
import { useContext } from "react";
const PostList = () => {
  const { postList } = useContext(postListData);

  return (
    <>
      {postList.map((post) => {
        return <Post key={post.id} post={post} />;
      })}
    </>
  );
};
export default PostList;
