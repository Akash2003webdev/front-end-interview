import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const [user, setUser] = useState([]);
  const loadUsers = async () => {
    try {
      const res = await api.get("/");
      setUser(res.data);
      console.log(res.data);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  if (user.role === "user") {
    return (
      <>
        <Navbar />
        <div>
           <img src={user.imageUrl} alt="profile" /> <br/>
          {user.name}-{user.role}
        </div>
      </>
    );
  } else {
    const userArr = user?.filter((u) => u._id === localStorage.getItem("id"));
    console.log(userArr);
    return (
      <>
        <Navbar />

        <div>
          {userArr.map((user) => (
            <div key={user._id}>
              <img src={user.imageUrl} alt="profile" />
              <p>
                {user.name} - {user.role}
              </p>
            </div>
          ))}
          {userArr.map((user) => {
            console.log(user);
            if (user.role === "admin") {
              return (
                <button onClick={() => (window.location.href = "/admin")}>
                  admin panel
                </button>
              );
            }
          })}
        </div>
      </>
    );
  }
};

export default Dashboard;
