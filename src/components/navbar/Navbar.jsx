import React, { useState, useEffect } from 'react'
import './navbar.css'
import { IoMdHome } from "react-icons/io";
import { FaUser } from "react-icons/fa";
import { FaBookmark } from "react-icons/fa";
import { BiMessage } from "react-icons/bi";
import { MdWork } from "react-icons/md";

const Navbar = () => {
  const [activeNav, setActiveNav] = useState('#home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'contact']
      const scrollY = window.scrollY

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el) {
          const top = el.offsetTop - 200
          if (scrollY >= top) {
            setActiveNav(`#${sections[i]}`)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav aria-label="Main Navigation">
      <a 
        href='#home' 
        onClick={() => setActiveNav('#home')} 
        className={activeNav === '#home' ? 'active' : ''}
        aria-label="Home"
      >
        <IoMdHome />
      </a>
      <a 
        href='#about' 
        onClick={() => setActiveNav('#about')} 
        className={activeNav === '#about' ? 'active' : ''}
        aria-label="About"
      >
        <FaUser />
      </a>
      <a 
        href='#experience' 
        onClick={() => setActiveNav('#experience')} 
        className={activeNav === '#experience' ? 'active' : ''}
        aria-label="Experience"
      >
        <FaBookmark />
      </a>
      <a 
        href='#projects' 
        onClick={() => setActiveNav('#projects')} 
        className={activeNav === '#projects' ? 'active' : ''}
        aria-label="Projects"
      >
        <MdWork />
      </a>
      <a 
        href='#contact' 
        onClick={() => setActiveNav('#contact')} 
        className={activeNav === '#contact' ? 'active' : ''}
        aria-label="Contact"
      >
        <BiMessage />
      </a>
    </nav>
  )
}

export default Navbar
