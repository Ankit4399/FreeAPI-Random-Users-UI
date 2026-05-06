import React from "react";
import "./App.css";

const UserCard = ({ user }) => {
  return (
    <div className="card">
      <img src={user.picture.large} alt="user" className="avatar" />

      <h2 className="name">
        {user.name.title} {user.name.first} {user.name.last}
      </h2>

      <p className="email">{user.email}</p>

      <div className="info">
        <p>📍 {user.location.city}, {user.location.country}</p>
        <p>🎂 Age: {user.dob.age}</p>
        <p>⚧ Gender: {user.gender}</p>
        <p>📞 {user.phone}</p>
      </div>
    </div>
  );
};

export default UserCard;