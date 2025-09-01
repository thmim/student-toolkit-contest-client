import React from 'react';
import { NavLink } from 'react-router';
const Navbar = () => {
  const links =
    <>
     <li><NavLink>Home</NavLink></li>
     <li><NavLink>Add Tasks</NavLink></li>
     <li><NavLink>Study Planner</NavLink></li>
     
    </>
  return (
    <div className="navbar text-slate-900 shadow-sm px-20 mx-auto py-3">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-bold">
            {
              links
            }
          </ul>
        </div>
        {/* <div className='flex items-center gap-3'>
          <img className='w-14 h-14' src={logo} alt="Logo" />
          
        </div> */}
        <p className='text-2xl font-bold'><span className='text-yellow-500'>Chilln</span><span className='text-blue-400'>Study</span></p>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-bold">
          {links}
        </ul>
      </div>
      <div className="navbar-end gap-2">
        {/* <a className="btn bg-blue-400">Login</a> */}
        <a class="btn bg-blue-400">Login</a>
        <a className="btn bg-yellow-400">Signup</a>
      </div>
    </div>
  );
};

export default Navbar;