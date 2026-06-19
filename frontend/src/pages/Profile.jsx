function Profile() {
  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "20px auto",
        padding: "20px",
        background: "white",
        borderRadius: "10px",
        boxShadow: "0px 0px 10px rgba(0,0,0,0.1)"
      }}
    >
      <center>
        <img
          src="https://i.pravatar.cc/150"
          alt="Profile"
          style={{
            borderRadius: "50%",
            width: "150px"
          }}
        />

        <h2>Krishna Koushik</h2>
      </center>

      <hr />

      <p><strong>Email:</strong> kalalkrishnakoushik36@gmail.com</p>

      <p><strong>Project:</strong> Social Connect App</p>

      <p><strong>Total Posts:</strong> 5</p>

      <p><strong>Total Friends:</strong> 2</p>

      <p><strong>Status:</strong> Active User</p>
    </div>
  );
}

export default Profile;