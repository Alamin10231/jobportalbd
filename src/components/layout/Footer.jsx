import React from 'react'

export default function Footer() {
  return (

    <div>
       <footer className="bg-[#FFFF] text-black p-6 mt-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        {/* Logo / Site Name */}
        <div className="text-xl font-bold mb-4 md:mb-0">
          আমার সাইট
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-6 mb-4 md:mb-0">
          <a href="/" className="hover:underline">
            হোম
          </a>
          <a href="/jobs" className="hover:underline">
            চাকরি
          </a>
          <a href="/about" className="hover:underline">
            আমাদের সম্পর্কে
          </a>
          <a href="/contact" className="hover:underline">
            যোগাযোগ
          </a>
        </div>

        {/* Copyright */}
        <div className="text-sm">
          © {new Date().getFullYear()} আমার সাইট. সব অধিকার সংরক্ষিত.
        </div>
      </div>
    </footer>
   
    </div>
 
  )
}
