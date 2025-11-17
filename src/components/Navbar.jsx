import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.webp'
import { CiSearch } from 'react-icons/ci'
import { IoIosHome } from "react-icons/io";
import { CiBookmarkPlus } from "react-icons/ci";

function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 bg-teal-600 text-white z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-6">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} className="h-10 w-10" alt="logo" />
          <span className="text-xl text-black font-semibold">BookStore</span>
        </div>

        {/* Nav Links */}
        <div className="flex items-center gap-10 text-lg font-medium">
          <Link to="/" className="flex items-center gap-1 hover:text-teal-200" style={{color:"black"}}>
            <IoIosHome size={20} /> Home
          </Link>
          <Link to="/books" className="flex items-center gap-1 hover:text-teal-200" style={{color:"black"}}>
            <CiSearch size={20} /> Browse Books
          </Link>
          <Link to="/add-book" className="flex items-center gap-1 hover:text-teal-200" style={{color:"black"}}>
            <CiBookmarkPlus size={20} /> Add Book
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
