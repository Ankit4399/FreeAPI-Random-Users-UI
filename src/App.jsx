import React, { useEffect, useState } from "react";
import "./App.css";
import UserCard from "./UserCard";

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/randomusers"
      );
      const data = await res.json();
      setUsers(data.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="app dark">
      <h1 className="title">✨ Random Users</h1>

      {loading ? (
        <p className="loading">Fetching users...</p>
      ) : (
        <div className="grid">
          {users.map((user) => (
            <UserCard key={user.login.uuid} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;