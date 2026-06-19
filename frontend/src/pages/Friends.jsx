import { useEffect, useState } from "react";

function Friends() {
  const [senderEmail, setSenderEmail] = useState("");
  const [receiverEmail, setReceiverEmail] = useState("");
  const [requests, setRequests] = useState([]);

  const sendRequest = async () => {
    const res = await fetch("https://social-connect-backend-qqb0.onrender.com/api/friends/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ senderEmail, receiverEmail })
    });

    const data = await res.json();
    alert(data.message);
    getRequests();
  };

  const getRequests = async () => {
    const res = await fetch("https://social-connect-backend-qqb0.onrender.com/api/friends");
    const data = await res.json();
    setRequests(data);
  };

  const acceptRequest = async (id) => {
    const res = await fetch(`https://social-connect-backend-qqb0.onrender.com/api/friends/accept/${id}`, {
      method: "PUT"
    });

    const data = await res.json();
    alert(data.message);
    getRequests();
  };

  useEffect(() => {
    getRequests();
  }, []);

  return (
    <div>
      <h1>Friends</h1>

      <input placeholder="Your Email" onChange={(e) => setSenderEmail(e.target.value)} />
      <br /><br />

      <input placeholder="Friend Email" onChange={(e) => setReceiverEmail(e.target.value)} />
      <br /><br />

      <button onClick={sendRequest}>Send Friend Request</button>

      <h2>All Requests</h2>

      {requests.map((req) => (
        <div key={req._id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <p>From: {req.senderEmail}</p>
          <p>To: {req.receiverEmail}</p>
          <p>Status: {req.status}</p>

          {req.status === "pending" && (
            <button onClick={() => acceptRequest(req._id)}>Accept</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Friends;