import React, { useContext } from "react";
import logoImg from "../../assets/foursquare-logo.svg";
import EliotAvatar from "../../images/eliot  Avatar.jpg";
import { userContext } from "../UserContext/UserContext";
import LoginIcon from "@mui/icons-material/Login";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  let { user , setUser } = useContext(userContext);
  let navigate = useNavigate();

  function LogOut(){
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  }

  return (
    <nav className="bg-white border-gray-200 dark:bg-gray-900">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <a
          href="https://flowbite.com/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <img src={logoImg} className="h-8" alt="Flowbite Logo" />
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            SocialApp
          </span>
        </a>

        {user ? (
          <div className="flex items-center gap-4">
            <img
              className="w-10 h-10 rounded-full"
              src={user.user.photo}
              alt="user photo"
            ></img>
            <div className="font-medium dark:text-white">
              <div className=" inline">Hello {user.user.name}</div>
              <LoginIcon className=" mx-2"></LoginIcon>
              {/* <div className="text-sm text-gray-500 dark:text-gray-400">Joined in August 2014</div> */}
            </div>
          </div>
        ) : (
          <ul>
            <Link to={"/"} className=" mx-4">Login</Link>
            <Link to={"/register"}>Register</Link>
          
          </ul>
        )}
      </div>
    </nav>
  );
}
