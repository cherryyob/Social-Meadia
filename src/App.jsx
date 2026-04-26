import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Footer from "./componant/Footer";
import Header from "./componant/Header";
import SideBar from "./componant/SideBar";
import PostList from "./componant/PostList";
import CreatePost from "./componant/CreatePost";
import { useState } from "react";
import PostListProvider from "./store/post-list-store";

function App() {
  const [selectedTab, setSelectedTab] = useState("Home");
  return (
    <PostListProvider>
      <div className="app-container">
        <SideBar
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        ></SideBar>
        <div className="containt">
          <Header></Header>
          <div className="createPost">
            {selectedTab === "Home" ? (
              <PostList></PostList>
            ) : (
              <CreatePost></CreatePost>
            )}
          </div>
          <Footer></Footer>
        </div>
      </div>
    </PostListProvider>
  );
}

export default App;
