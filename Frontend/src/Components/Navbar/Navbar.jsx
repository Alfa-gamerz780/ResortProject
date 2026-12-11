import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from "react-router-dom";
import './Navbar.css'
import 'bootstrap-icons/font/bootstrap-icons.css';
import logo from '../../assets/logo.png'

const Navbar = () => {
  const navigate = useNavigate();
  const [toggle, setToggle] = useState('flex');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 1100) {
        setToggle('none');
      } else {
        setToggle('flex');
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleResize();
    handleScroll();

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handleToggle() {
    setToggle((prev) => (prev === 'none' ? 'flex' : 'none'));
  }

  function closeMobileMenu() {
    if (window.innerWidth <= 1100) {
      setToggle('none');
    }
  }

  return (
    <div id='nav-div' className={scrolled ? "active-nav" : ""}>
      <img
        src={logo}
        alt="Armonia Resort & Spa"
        style={{ cursor: 'pointer' }}
        onClick={() => {
          closeMobileMenu();
          navigate('/');
        }}
      />
      <ul
        className={scrolled ? "scroll-nav-item" : ''}
        id='nav-ul'
        style={{
          display: `${toggle}`
        }}
      >
        <NavLink to={'/'} end onClick={closeMobileMenu} className={({ isActive }) => isActive ? "active-link" : "not-active"}>Home</NavLink>
        <NavLink to={'about'} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "active-link" : "not-active"}>About</NavLink>
        <NavLink to={'rooms'} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "active-link" : "not-active"}>Rooms</NavLink>
        <NavLink to={'amenities'} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "active-link" : "not-active"}>Amenities</NavLink>
        <NavLink to={'gallery'} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "active-link" : "not-active"}>Gallery</NavLink>
        <NavLink to={'review'} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "active-link" : "not-active"}>Review</NavLink>
        <NavLink to={'contact'} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "active-link" : "not-active"}>Contact</NavLink>
      </ul>
      <div id='nav-btns'>
        <button id='book-btn' onClick={() => { closeMobileMenu(); navigate('rooms'); }}>Book Now</button>
        <button id='nav-toggle' onClick={handleToggle}>
          <i className="bi bi-list"></i>
        </button>
      </div>
    </div>
  )
}

export default Navbar
