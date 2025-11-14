import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const nav = useNavigate();
  return (
    <div style={{
      display: "flex",
      gap:"10px"
    }}>
      <Link to={"/register"}>Register</Link>
      <br />    <br />
      <Link to={"/login"}>Login</Link>
       <br />    <br />
      <button
        onClick={() => {
          localStorage.clear();
          nav("/login");
        }}
      >
        logout
      </button>
    </div>
  );
};

export default Navbar;
