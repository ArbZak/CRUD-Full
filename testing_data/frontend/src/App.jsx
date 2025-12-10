import React, { useState } from "react";
import Header from "./components/Header";
import ListTable from "./components/ListTable";
import AddUser from "./components/AddUser";
import UpdateUser from "./components/UpdateUser";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


const App = () => {
  const [singleUser, setSingleUser] = useState({});
 
  return (
    <Router>
      <Header />
      <Routes>
        <Route 
          path="/" 
          element={<ListTable setSingleUser={setSingleUser} />} 
        />
        
        <Route path="/add" element={<AddUser />} />

        <Route
          path="/update"
          element={<UpdateUser singleUser={singleUser} />}
        />
      </Routes>

      {/* <Table /> */}
    </Router>
  );
};

export default App;
