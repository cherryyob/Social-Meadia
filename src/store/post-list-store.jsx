import { createContext, useReducer } from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});
const postListReducer = (currentPostList, action) => {
  let newList = currentPostList;

  if (action.type === "DELETE") {
    newList = currentPostList.filter((post) => post.id !== action.payload.id);
  } else if (action.type === "ADD-POST") {
    const newItem = {
      id: 3,
      title: action.payload.userTitle,
      body: action.payload.userBody,
      reaction: action.payload.userReaction,
      userId: action.payload.userId,
      tags: action.payload.userTags,
    };
    newList = [newItem, ...currentPostList];
    console.log(newList);
  }
  return newList;
};
const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    postListReducer,
    DEFAULT_POST_LIST,
  );
  const addPost = (userTitle, userBody, userReaction, userId, userTags) => {
    dispatchPostList({
      type: "ADD-POST",
      payload: {
        userTitle,
        userBody,
        userReaction,
        userId,
        userTags,
      },
    });
  };

  const deletePost = (id) => {
    const Action = {
      type: "DELETE",
      payload: { id },
    };
    dispatchPostList(Action);
  };

  return (
    <PostList.Provider value={{ postList, addPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};
const DEFAULT_POST_LIST = [
  {
    id: 1,
    title: "Going to Mumbai",
    body: "Hi frainds, i am going to mumbai for vacations hope enjoyin and have full masti",
    reaction: 2,
    userId: "user-9",
    tags: ["mumbai", "vacation", "enjoing"],
  },
  {
    id: 2,
    title: "Going to Mumbai",
    body: "Hi frainds, i am going to mumbai for vacations hope enjoyin and have full masti",
    reaction: 2,
    userId: "user-12",
    tags: ["mumbai", "vacation", "enjoing"],
  },
];
export default PostListProvider;
