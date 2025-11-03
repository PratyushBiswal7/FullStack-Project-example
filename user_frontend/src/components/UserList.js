import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    const response = await axios.get("http://localhost:5000/users");
    setUsers(response.data);
  };

 const deleteUser = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/users/${id}`);
    setUsers(users.filter((user) => user._id !== id)); // Immediate UI update
  } catch (error) {
    console.log(error);
    getUsers(); // Re-fetch on error to stay in sync
  }
};

  return (
    <div className="columns mt-5">
      <div className="column is-half">
        <Link to="add">Add New User</Link>

        <table>
          <thead>
            <tr>
              <th>N0.</th>
              <th>Name.</th>
              <th>Email</th>
              <th>City</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.city}</td>
                <td>
                  <Link to={`edit/${user._id}`}>Edit</Link>
                  <button onClick={() => deleteUser(user._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserList;
