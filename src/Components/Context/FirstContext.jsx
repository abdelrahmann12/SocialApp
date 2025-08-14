import React, { createContext, useState } from 'react'
import Hero from '../../Pages/Hero/Hero';
import Navbar from '../Navbar/Navbar';
export let CounterContext = createContext()


export function ShareData(props){
    let[count , setCount] =useState(1);
    return <CounterContext.Provider value={{count , setCount}}>
        {props.children}
    </CounterContext.Provider>
}