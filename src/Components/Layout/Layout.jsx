import React from 'react'
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';

export default function Layout() {
  return (
    <div className=' min-h-screen bg-stone-700'>
      <Navbar></Navbar>
      
          <Outlet></Outlet>
      
      

    </div>
  )
}
