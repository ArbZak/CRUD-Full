import React from 'react'
import { Box, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const AddButton = () => {
  return (
    
    <Box>
      <Link to="/add">
        <Button style={{
          marginBottom: "8px",
          background: "rgb(29,69,107)",
          color: "whitesmoke",
          cursor: "pointer"
        }}>Add New User</Button>
      </Link>
    </Box>

  )
}

export default AddButton;

