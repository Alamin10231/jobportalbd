import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div>

      <nav className="bg-white  text-black p-4 flex justify-between items-center  fixed top-0 left-0 right-0 z-50 shadow-md  ">
      <div className="text-2xl font-bold">আমার সাইট </div>
      <div className="space-x-4 ">
        <Link to="/" className="hover:underline">
          হোম
        </Link>
        <Link to="/jobs" className="hover:underline">
          চাকরি
        </Link>
        <Link to="/about" className="hover:underline">
          আমাদের সম্পর্কে 
        </Link>
        <Link to="/contact" className="hover:underline">
          যোগাযোগ
        </Link>
      </div>
    </nav>
    </div>
  )
}
