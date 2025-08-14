import axios from "axios";
import { createContext, useEffect, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export let userContext = createContext();

export function UserContextProvider(props){
    useEffect(()=>{
        if(localStorage.getItem("token")){
            console.log("done user context");
            GetUserData()
        }
    },[])
    let [user , setUser] = useState(null);

    async function GetUserData(){
        let {data} = await axios.get("https://linked-posts.routemisr.com/users/profile-data" ,{
            headers:{
                token:localStorage.getItem("token"),
            }
        })
        setUser(data);
        console.log(data);
    }
    
    return <userContext.Provider value={{GetUserData , user , setUser}}>
        {props.children}
    </userContext.Provider>
}

