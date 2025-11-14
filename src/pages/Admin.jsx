import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import Navbar from "../components/Navbar";

const Admin = () => {
  const [users, setUsers] = useState([]);
  const nav = useNavigate();

  const loadUsers = async () => {
    try {
      const res = await api.get("/");
      setUsers(res.data);
      console.log(res.data);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

 
  return (
    <>
      <Navbar/>
      <div>
      {users.map((user) => (
        <p key={user._id}>
          {user.name}-{user.role}
        </p>
      ))}
    </div>
    </>
    
  );
};

export default Admin;
