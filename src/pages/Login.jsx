import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import Navbar from "../components/Navbar";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/api/login", { email, password });
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("id", res.data.id);
      const root = res.data.role;
      window.location.href = "/";

      console.log(res.data);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };
  let statement = "";
  if (loading === true) {
    statement = "Loading....";
  } else {
    statement = "Login there";
  }

  return (
    <>
      <Navbar />
      <form onSubmit={submit}>
        <h2>Login</h2>
        <input
          required
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          required
          placeholder="password"
          type="password"
          value={password}
          onChange={(e) =>setPassword(e.target.value)
            // alert("please enter the email");
            
          }
        />
        <button type="submit">Login</button>
        <p>
          No account?
          <Link to={"/register"}>Register</Link>
        </p>
      </form>

      <p>{statement}</p>
    </>
  );
};

export default Login;
