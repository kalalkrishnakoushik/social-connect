import { useState } from "react";

function CreatePost() {
  const [userName, setUserName] = useState("");
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleCreatePost = async () => {
    const response = await fetch(
      "https://social-connect-backend-qqb0.onrender.com/api/posts/create",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userName,
          caption,
          imageUrl
        })
      }
    );

    const data = await response.json();
    alert(data.message);
  };

  return (
    <div>
      <h1>Create Post</h1>

      <input placeholder="User Name" onChange={(e) => setUserName(e.target.value)} />
      <br /><br />

      <input placeholder="Caption / Idea" onChange={(e) => setCaption(e.target.value)} />
      <br /><br />

      <input placeholder="Image URL" onChange={(e) => setImageUrl(e.target.value)} />
      <br /><br />

      <button onClick={handleCreatePost}>Create Post</button>
    </div>
  );
}

export default CreatePost;