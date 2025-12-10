import { Box, Button, TextField } from "@mui/material";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddUser = () => {
  const [user, setUser] = useState({
    name: "",
    email: ""
  });

  const navigate = useNavigate();

  const inputHandler = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const submitHandler = async () => {
    try {
      await axios.post("http://localhost:4004/api/user", user);
      setUser({ name: "", email: "" });
      navigate("/");
    } catch (error) {
      console.error(error);
    }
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
                cursor: "pointer"
              }}>Back To Home</Button>
        </Link>
      <TextField name="name" label="Name" variant="outlined" style={{margin: "8px"}} onChange={inputHandler} />
      <TextField name="email" label="Email" variant="outlined" style={{margin: "8px"}} onChange={inputHandler} />
      <Button style={{
          margin: "8px",
          background: "rgb(29,69,107)",
         color: "whitesmoke",
          
       }} onClick={submitHandler}>Add User</Button>
    </Box>
  );
};

export default AddUser;






