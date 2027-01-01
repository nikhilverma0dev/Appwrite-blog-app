import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import AddPost from "../pages/AddPost";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import AllPosts from "../pages/AllPosts";
import Post from "../pages/Post";

const routes = createBrowserRouter([
  {
    element: <RootLayout />,
    path: "/",
    children: [
      { index: true, element: <Home /> },
      { path: "add-post", element: <AddPost /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "all-posts", element: <AllPosts /> },
      { path: "all-posts/:slug", element: <Post /> },
    ],
  },
]);

export default routes;
