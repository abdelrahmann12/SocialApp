import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Login from "./Pages/Login/Login";
import Register from "./Pages/Register/Register";
import Layout from "./Components/Layout/Layout";
import Hero from "./Pages/Hero/Hero";
import { CounterContext, ShareData } from "./Components/Context/FirstContext";
import { UserContextProvider } from "./Components/UserContext/UserContext";
import ProtectedRouter from "./Components/ProtectedRouter/ProtectedRouter";
import { Toaster } from "react-hot-toast";

function App() {
  let Routes = createBrowserRouter([
    {
      path: "/",
      element: <Layout></Layout>,
      children: [
        { index: true, element: <Login></Login> },
        { path: "register", element: <Register></Register> },
        { path: "hero", element:<ProtectedRouter><Hero></Hero></ProtectedRouter>},
      ],
    },
  ]);
  return (
    <>
          <UserContextProvider>
            <RouterProvider router={Routes}>     
            </RouterProvider>
            <Toaster></Toaster>
          </UserContextProvider>
          
      
        
      
    </>
  );
}

export default App;
