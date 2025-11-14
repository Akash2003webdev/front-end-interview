import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
const AppLayout = () => {
  return (
    <div>
      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default AppLayout;
