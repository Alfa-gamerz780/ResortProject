import React, { useEffect, useState } from 'react';
import './Bookings.css';
import { useDispatch, useSelector } from 'react-redux';
import { deleteBooking, getBookings, updateBookingStatus } from '../../features/bookingSlice';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import { FaCalendarDays } from "react-icons/fa6";

const STATUS_OPTIONS = ["Confirmed", "CheckedIn", "CheckedOut", "Cancelled"];

const Bookings = () => {
  const dispatch = useDispatch();
  const { bookings, loading } = useSelector((state) => state.booking);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    dispatch(getBookings());
  }, [dispatch]);

  const filteredBookings =
    filter === "All"
      ? bookings
      : bookings.filter((b) => (b.status || "Confirmed") === filter);

  const handleStatusChange = async (id, status) => {
    try {
      await dispatch(updateBookingStatus({ id, status })).unwrap();
      toast.success(`Booking marked as ${status}`);
    } catch (error) {
      toast.error(error || "Can't update booking status");
    }
  };

  const handleDelete = async (id) => {
    try {
      const result = await Swal.fire({
        title: "Warning",
        text: "Want to delete this booking",
        icon: "warning",
        showCancelButton: true,
      });

      if (result.isConfirmed) {
        await dispatch(deleteBooking(id)).unwrap();
        toast.success("Booking Deleted Successfully");
      }
    } catch (error) {
      toast.error(error || "Can't delete booking");
    }
  };

  return (
    <div className='bookings-page'>
      <div className='bookings-header'>
        <h2>Bookings Management</h2>
        <div className='bookings-filter-tabs'>
          {["All", ...STATUS_OPTIONS].map((tab) => (
            <button
              key={tab}
              type='button'
              onClick={() => setFilter(tab)}
              className={filter === tab ? 'booking-tab-active' : 'booking-tab'}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {loading && bookings.length === 0 ? (
        <p className='bookings-empty'>Loading bookings...</p>
      ) : filteredBookings.length === 0 ? (
        <p className='bookings-empty'>No bookings found.</p>
      ) : (
        <div className='bookings-grid'>
          {filteredBookings.map((booking) => (
            <div className='booking-admin-card' key={booking._id}>
              <div className='booking-admin-top'>
                <div>
                  <b>{booking.userName}</b>
                  <small>{booking.email || "No email"} &bull; {booking.phoneNo || "No phone"}</small>
                </div>
                <span className={`status-pill status-${(booking.status || "Confirmed").toLowerCase()}`}>
                  {booking.status || "Confirmed"}
                </span>
              </div>

              <hr />

              <div className='booking-admin-info'>
                <p><b>Room:</b> {booking.roomName || booking.roomId?.roomName || "Room"}</p>
                <p><b>Stay:</b> {booking.nights || 1} Night(s) &bull; {booking.noOfRoom || 1} Room(s) &bull; {booking.noOfGuest || "-"} Guest(s)</p>
                <p className='booking-dates'>
                  <FaCalendarDays />{" "}
                  {booking.checkIn
                    ? new Date(booking.checkIn).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
                    : "N/A"}
                  {" "}to{" "}
                  {booking.checkOut
                    ? new Date(booking.checkOut).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
                    : "N/A"}
                </p>
                {booking.specialRequest && (
                  <p><b>Note:</b> {booking.specialRequest}</p>
                )}
                <p className='booking-amount'>
                  <b>Total:</b> ₹{Number(booking.paymentAmount || 0).toLocaleString("en-IN")}
                </p>
              </div>

              <hr />

              <div className='booking-admin-actions'>
                <select
                  value={booking.status || "Confirmed"}
                  onChange={(e) => handleStatusChange(booking._id, e.target.value)}
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <button
                  type='button'
                  className='booking-del-btn'
                  onClick={() => handleDelete(booking._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookings;
