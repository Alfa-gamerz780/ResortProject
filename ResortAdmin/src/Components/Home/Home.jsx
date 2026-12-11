import React, { useEffect } from 'react';
import './Home.css';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getRoom } from '../../features/roomSlice';
import { getReview } from '../../features/reviewSlice';
import { getQuarry } from '../../features/quarrySlice';
import { getAdmin } from '../../features/authSlice';
import { getBookings } from '../../features/bookingSlice';

import { IoBed, IoPersonSharp } from "react-icons/io5";
import { MdOutlineSpeakerNotes } from "react-icons/md";
import { LuMessageCircleQuestion } from "react-icons/lu";
import { FaCalendarCheck, FaRupeeSign } from "react-icons/fa";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, staff } = useSelector((state) => state.auth);
  const rooms = useSelector((state) => state.room.rooms);
  const reviews = useSelector((state) => state.review.reviews);
  const quarries = useSelector((state) => state.quarry.quarries);
  const bookings = useSelector((state) => state.booking.bookings);

  useEffect(() => {
    dispatch(getRoom());
    dispatch(getReview());
    dispatch(getQuarry());
    dispatch(getAdmin());
    dispatch(getBookings());
  }, [dispatch]);

  const totalRevenue = bookings
    .filter((b) => b.status !== "Cancelled")
    .reduce((sum, b) => sum + (Number(b.paymentAmount) || 0), 0);

  const stats = [
    {
      label: "Total Bookings",
      value: bookings.length,
      icon: <FaCalendarCheck />,
      path: "/home/bookings",
    },
    {
      label: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      icon: <FaRupeeSign />,
      path: "/home/bookings",
    },
    {
      label: "Total Rooms",
      value: rooms.length,
      icon: <IoBed />,
      path: "/home/roomset",
    },
    {
      label: "Guest Reviews",
      value: reviews.length,
      icon: <MdOutlineSpeakerNotes />,
      path: "/home/review",
    },
    {
      label: "Guest Queries",
      value: quarries.length,
      icon: <LuMessageCircleQuestion />,
      path: "/home/quarry",
    },
    {
      label: "Staff Members",
      value: staff.length,
      icon: <IoPersonSharp />,
      path: "/home/profile",
    },
  ];

  return (
    <div className='admin-home-container'>
      <div className='admin-welcome-banner'>
        <div>
          <span className='admin-banner-tag'>ARMONIA RESORT & SPA ADMIN</span>
          <h2>Welcome back, {user?.empName || user?.empEmail || "Admin"}</h2>
          <p>Role: <b>{user?.role || "Staff"}</b> &bull; Manage rooms, bookings, guest inquiries, reviews, and staff from one place.</p>
        </div>
        <button type='button' onClick={() => navigate('/home/bookings')}>
          View Bookings
        </button>
      </div>

      <div className='admin-stats-grid'>
        {stats.map((stat) => (
          <div
            key={stat.label}
            className='admin-stat-card'
            onClick={() => navigate(stat.path)}
          >
            <div className='admin-stat-icon'>{stat.icon}</div>
            <div>
              <p className='admin-stat-value'>{stat.value}</p>
              <span className='admin-stat-label'>{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className='admin-dashboard-sections'>
        <div className='admin-panel'>
          <div className='admin-panel-head'>
            <h3>Recent Bookings</h3>
            <button type='button' onClick={() => navigate('/home/bookings')}>
              Manage All
            </button>
          </div>
          {bookings.length === 0 ? (
            <p className='admin-empty-text'>No bookings recorded yet.</p>
          ) : (
            <div className='admin-recent-list'>
              {bookings.slice(0, 5).map((booking) => (
                <div className='admin-recent-item' key={booking._id}>
                  <div>
                    <b>{booking.userName}</b>
                    <small>{booking.roomName || booking.roomId?.roomName || "Room"} &bull; {booking.nights || 1} night(s)</small>
                  </div>
                  <div className='admin-recent-right'>
                    <span className={`status-pill status-${(booking.status || "Confirmed").toLowerCase()}`}>
                      {booking.status || "Confirmed"}
                    </span>
                    <b>₹{Number(booking.paymentAmount || 0).toLocaleString("en-IN")}</b>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className='admin-panel'>
          <div className='admin-panel-head'>
            <h3>Recent Guest Queries</h3>
            <button type='button' onClick={() => navigate('/home/quarry')}>
              View All
            </button>
          </div>
          {quarries.length === 0 ? (
            <p className='admin-empty-text'>No guest queries yet.</p>
          ) : (
            <div className='admin-recent-list'>
              {quarries.slice(0, 5).map((q) => (
                <div className='admin-recent-item' key={q._id}>
                  <div>
                    <b>{q.subject || q.name}</b>
                    <small>{q.name} ({q.email})</small>
                  </div>
                  <small>
                    {new Date(q.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                    })}
                  </small>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
