import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  const [editUser, setEditUser] = useState(null);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const addUser = (user) => {
    setUsers([...users, user]);
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const updateUser = (updatedUser) => {
  setUsers(
    Array.isArray(users) ? users.map((user) =>
          user.id === updatedUser.id
            ? updatedUser
            : user
        )
      : []
  );

  setEditUser(null);
};

  return (
    <div className="container">
      <Navbar />

      <UserForm
        addUser={addUser}
        editUser={editUser}
         updateUser={updateUser}
      />

      <UserTable
        users={users}
        deleteUser={deleteUser}
        setEditUser={setEditUser}
      />
    </div>
  );
}
