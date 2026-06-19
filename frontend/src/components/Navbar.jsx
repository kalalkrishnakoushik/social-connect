function Navbar({ setPage }) {
  return (
    <div
      style={{
        backgroundColor: "#2563eb",
        padding: "15px"
      }}
    >
      <button onClick={() => setPage("home")}>Home</button>

      <button onClick={() => setPage("register")}>
        Register
      </button>

      <button onClick={() => setPage("login")}>
        Login
      </button>

      <button onClick={() => setPage("create")}>
        Create Post
      </button>

      <button onClick={() => setPage("friends")}>
        Friends
      </button>

      <button onClick={() => setPage("profile")}>
        Profile
      </button>
    </div>
  );
}

export default Navbar;