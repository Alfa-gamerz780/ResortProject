import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from "react-router-dom";
import './Navbar.css'
import { IoHome, IoBed, IoPersonSharp } from "react-icons/io5";
import { MdOutlineSpeakerNotes } from "react-icons/md";
import { LuMessageCircleQuestion } from "react-icons/lu";
import { FaCalendarCheck } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { logoutThunk } from '../../features/authSlice';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

const Navbar = () => {
  const navigate = useNavigate();
  const [toggle, setToggle] = useState('flex');
  const [winSize, setWinSize] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 1100) {
        setToggle('none')
        setWinSize(false)
      } else {
        setToggle('flex')
        setWinSize(true)
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function handleToggle() {
    setToggle((prev) => (prev === 'none' ? 'flex' : 'none'));
  }

  function closeMobileMenu() {
    if (window.innerWidth <= 1100) {
      setToggle('none');
    }
  }

  async function handleLogout() {
    try {
      await Swal.fire({
        title: "Warning",
        text: "Want to Logout",
        icon: "error",
        showCancelButton: true,
      }).then(async (result) => {
        if (result.isConfirmed) {
          await dispatch(logoutThunk()).unwrap();
          toast.warning("Logout Successfully");
          navigate("/");
        }
      })
    } catch (error) {
      toast.error(error || "Logout Failed");
    }
  }

  return (
    <div className='navbar-div'>
      <ul
        id='nav-ul'
        style={{
          display: `${toggle}`
        }}
      >
        <NavLink to={'/home'} end onClick={closeMobileMenu} className={({ isActive }) => isActive ? "nav-active" : "not-active"}><IoHome className='mb-1' />Home</NavLink>
        <NavLink to={'bookings'} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "nav-active" : "not-active"}><FaCalendarCheck /> Bookings</NavLink>
        <NavLink to={'roomset'} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "nav-active" : "not-active"}><IoBed /> Rooms</NavLink>
        <NavLink to={'review'} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "nav-active" : "not-active"}><MdOutlineSpeakerNotes />Reviews</NavLink>
        <NavLink to={'quarry'} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "nav-active" : "not-active"}><LuMessageCircleQuestion />Quarry</NavLink>
        <NavLink to={'profile'} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "nav-active" : "not-active"}><IoPersonSharp />Staff</NavLink>

        {
          (winSize === true) ? "" : <button className='bg-danger' onClick={() => handleLogout()}>Logout</button>
        }
      </ul>
      {
        (winSize === true) ? <button className='bg-danger' onClick={() => handleLogout()}>Logout</button> : ""
      }
      <button id='nav-toggle' onClick={handleToggle}>
        <i className="bi bi-list"></i>
      </button>
    </div>
  )
}

export default Navbar
