import React, { useState, useEffect } from 'react'
import axios from "axios"
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link } from 'react-router-dom';
import AddButton from './AddButton';

const ListTable = ({ setSingleUser }) => {
  const [Usser, setUsser] = useState([]);



  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("http://localhost:4004/api/user");
      setUsser(response.data.data);
    };
    fetchData();
  }, []);

 const editHandler =  (e) => {
  setSingleUser(e);
};


 const deleteHandler = async (e) => {
  await axios.delete(`http://localhost:4004/api/user/${e.id}`);
  const response = await axios.get("http://localhost:4004/api/user");
  setUsser(response.data.data);
  
};


  return (
    <TableContainer style={{ marginTop: "4%", marginLeft: "6%", marginRight: "6%", width: "90%", borderRadius: "16px" }}>
      <AddButton />
      <Table>
        <TableHead>
          <TableRow style={{ background: "rgb(29,69,107)" }}>
            <TableCell style={{ color: "whitesmoke" }}>ID</TableCell>
            <TableCell style={{ color: "whitesmoke" }}>Name</TableCell>
            <TableCell style={{ color: "whitesmoke" }}>Email</TableCell>
            <TableCell style={{ color: "whitesmoke" }}>Update</TableCell>
            <TableCell style={{ color: "whitesmoke" }}>Delete</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {Usser.map((e) => (
            <TableRow key={e.id} style={{ background: "silver" }}>
              <TableCell>{e.id}</TableCell>
              <TableCell>{e.name}</TableCell>
              <TableCell>{e.email}</TableCell>

              <TableCell>
                <Link
                  to="/update"
                  onClick={() => editHandler(e)}  
                >
                  <EditIcon />
                </Link>
              </TableCell>

              <TableCell>
                <DeleteIcon onClick={() => deleteHandler(e)}/>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ListTable;
