import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import Navbar from "../components/Navbar";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    adminCode: "",
    imageUrl: "",
  });

  const nav = useNavigate();
  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/api/register", form);
      console.log(res.data);
      alert("Registered successfully");
      nav("/login");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div>
      <Navbar/>
      <form onSubmit={submit}>
        <h2>Register</h2>
        <input name="name" placeholder="name" onChange={change} />
        <input name="email" placeholder="email" onChange={change} />
        <input name="password" placeholder="password" onChange={change} />
        <input name="imageUrl" placeholder="imageUrl" onChange={change} />
        {/* ... */}
        <select name="role" defaultValue="user" onChange={change}>
          <option value="user">user</option>
          <option value="admin">admin</option>
        </select>
        {form.role === "admin" && (
          <input name="adminCode" placeholder="admin code" onChange={change} />
        )}
        <button type="submit">register</button>
      </form>
              <p>
          Already Login ?
          <Link to={"/login"}>Register</Link>
        </p>
    </div>
  );
};

export default Register;
