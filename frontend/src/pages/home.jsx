import { useEffect, useState } from "react";

function Home() {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState("");

  const getPosts = async () => {
    const res = await fetch("https://social-connect-backend-qqb0.onrender.com/api/posts");
    const data = await res.json();
    setPosts(data);
  };

  const likePost = async (id) => {
    await fetch(`https://social-connect-backend-qqb0.onrender.com/api/posts/like/${id}`, {
      method: "Ptp://localhost:5000/api/posts/comment/UT"
    });

    getPosts();
  };

  const addComment = async (id) => {
    await fetch(`https://social-connect-backend-qqb0.onrender.com/api/posts/comment/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userName: "Krishna",
        text: commentText
      })
    });

    setCommentText("");
    getPosts();
  };

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div>
      <h1>Home Feed</h1>

      {posts.map((post) => (
        <div
          key={post._id}
          style={{
            background: "white",
            borderRadius: "10px",
            margin: "15px",
            padding: "15px",
            boxShadow: "0px 0px 8px rgba(0,0,0,0.1)"
          }}
        >
          <h3>{post.userName}</h3>
          <p>{post.caption}</p>

          <img src={post.imageUrl} width="250" alt="post" />

          <br /><br />

          <button onClick={() => likePost(post._id)}>
            ❤️ Like ({post.likes || 0})
          </button>

          <h4>Comments</h4>

          {post.comments?.map((comment, index) => (
            <p key={index}>
              <b>{comment.userName}:</b> {comment.text}
            </p>
          ))}

          <input
            placeholder="Write comment"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />

          <button onClick={() => addComment(post._id)}>
            Comment
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;