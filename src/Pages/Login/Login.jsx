
import Lottie from "lottie-react";
import Loginanimation from "../../animations/Login.json";
import { useForm } from 'react-hook-form';
import axios from 'axios';
import "./Login.css"
import { Link, useNavigate } from "react-router";
import { useContext } from "react";
import { userContext } from "../../Components/UserContext/UserContext";
import toast from "react-hot-toast";

export default function Login() {
  let {GetUserData} = useContext(userContext);
   let {register , handleSubmit } = useForm();
   let navigate = useNavigate()
   async function getData(values){
        let res = await axios.post("https://linked-posts.routemisr.com/users/signin" , values).catch((err)=>{
          toast.error(err.response.data.error);  
          console.log(err.response.data.error);
            
        })
        console.log("data is" , res);
        toast.success("login success");
        GetUserData();
        localStorage.setItem("token" , res.data.token)
        navigate("/hero");
    }
  return (
    <div className="login flex items-center h-screen">
      
      <div className="animation">
        <Lottie style={{ width: 400 }} animationData={Loginanimation}></Lottie>
      </div>
      <div className="loginForm mb-8">
        <h1>Sign up</h1>
        <form onSubmit={handleSubmit(getData)} className="max-w-sm mx-auto">
          <div className="mb-5">
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Your email
            </label>
            <input
            {...register("email")}
              type="email"
              id="email"
              name="email"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500
          focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400
          dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="name@flowbite.com"
              required
            />
          </div>
          <div className="mb-5">
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Your password
            </label>
            <input
              {...register("password")}
              type="password"
              id="password"
              name="password"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500
          focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400
          dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              required
            />
          </div>
          <div className="flex items-start mb-5">
            <div className="flex items-center h-5">
              <input
                id="remember"
                type="checkbox"
                name="remember"
               
                className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300
            dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800
            dark:focus:ring-offset-gray-800"
              />
            </div>
            <label
              htmlFor="remember"
              className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
            >
              Remember me
            </label>
          </div>
          <button
            type="submit"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none
        focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center
        dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Submit
          </button>
          <Link to={"/register"} className="ms-40">Create an account</Link>
        </form>
      </div>
    </div>
  );
}
