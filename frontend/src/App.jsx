import { useState } from "react";
import "./App.css";

import Home from "./pages/Home";
import Login from "./pages/login";
import Register from "./pages/register";
import CreatePost from "./pages/CreatePost";
import Friends from "./pages/Friends";
import Profile from "./pages/Profile";

import Navbar from "./components/Navbar";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <Navbar setPage={setPage} />

      {page === "home" && <Home />}

      {page === "register" && <Register />}

      {page === "login" && <Login />}

      {page === "create" && <CreatePost />}

      {page === "friends" && <Friends />}

      {page === "profile" && <Profile />}
    </div>
  );
}

export default App;