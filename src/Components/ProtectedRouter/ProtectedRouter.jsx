import React from 'react'
import Login from '../../Pages/Login/Login';
import { Navigate, useNavigate } from 'react-router-dom';

export default function ProtectedRouter(props) {
 
    
     if(localStorage.getItem("token")){
        return props.children ;
      } else {
        return <Navigate to={"/"}></Navigate>
      } 
    
    
     
   
  
}
