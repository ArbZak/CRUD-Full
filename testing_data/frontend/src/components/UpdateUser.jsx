import { Box, Button, TextField } from "@mui/material";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const UpdateUser = ({ singleUser }) => {
  const [user, setUser] = useState({
    name: singleUser.name,
    email: singleUser.email
  });

  const inputHandler = (e) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const navigate = useNavigate();

  const submitHandler = async () => {
    await axios.patch(`http://localhost:4004/api/user/${singleUser.id}`, user);
    navigate("/");
  };

  return (
    <Box style={{
      marginTop: "8%",
      marginLeft: "25%",
      marginRight: "25%",
      Width: "50%",
      display: "flex",
      flexDirection: "column",
    }}>
      <Link to="/">
        <Button style={{
          marginBottom: "8px",
          background: "rgb(29,69,107)",
          color: "whitesmoke",
        }}>Back To Home</Button>
      </Link>

      <TextField
        label="Name"
        name="name"
        variant="outlined"
        style={{ margin: "8px" }}
        value={user.name}
        onChange={inputHandler}
      />

      <TextField
        label="Email"
        name="email"  
        variant="outlined"
        style={{ margin: "8px" }}
        value={user.email}
        onChange={inputHandler}
      />

      <Button
        style={{
          margin: "8px",
          background: "rgb(29,69,107)",
          color: "whitesmoke",
        }}
        onClick={submitHandler}
      >
        Update
      </Button>
    </Box>
  );
};

export default UpdateUser;
