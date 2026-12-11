import React, { useEffect, useMemo } from 'react';
import './Booking.css';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getRoom } from '../../features/RoomSlice';
import { createBooking } from '../../features/BookingSlice';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

import { IoPersonOutline, IoArrowBack } from "react-icons/io5";
import { LuSquareArrowOutUpRight } from "react-icons/lu";
import { MdOutlineBed } from "react-icons/md";
import { FaCalendarCheck } from "react-icons/fa6";

const Booking = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { rooms, loading: roomsLoading } = useSelector((state) => state.room);
  const { loading: bookingLoading } = useSelector((state) => state.booking);

  const room = rooms.find((r) => r._id === id);

  useEffect(() => {
    if (!rooms.length) {
      dispatch(getRoom());
    }
  }, [dispatch, rooms.length]);

  const today = new Date().toISOString().split('T')[0];
  const tomorrowDate = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const prefill = location.state || {};

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      checkIn: prefill.checkIn || today,
      checkOut: prefill.checkOut || tomorrowDate,
      noOfRoom: prefill.rooms || 1,
      noOfGuest: prefill.guests || 1,
      userName: "",
      email: "",
      phoneNo: "",
      specialRequest: "",
    },
  });

  const watchCheckIn = watch("checkIn");
  const watchCheckOut = watch("checkOut");
  const watchNoOfRoom = Number(watch("noOfRoom")) || 1;

  const summary = useMemo(() => {
    if (!room) return { nights: 0, total: 0 };
    const start = new Date(watchCheckIn);
    const end = new Date(watchCheckOut);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return { nights: 0, total: 0 };
    }
    const nights = Math.max(0, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
    return {
      nights,
      total: nights * watchNoOfRoom * Number(room.roomPrice || 0),
    };
  }, [room, watchCheckIn, watchCheckOut, watchNoOfRoom]);

  const onSubmit = async (data) => {
    try {
      const payload = {
        roomId: room._id,
        userName: data.userName,
        email: data.email,
        phoneNo: data.phoneNo,
        checkIn: data.checkIn,
        checkOut: data.checkOut,
        noOfGuest: Number(data.noOfGuest),
        noOfRoom: Number(data.noOfRoom),
        specialRequest: data.specialRequest,
      };

      const booking = await dispatch(createBooking(payload)).unwrap();

      await Swal.fire({
        title: "Booking Confirmed!",
        html: `
          <p><strong>${booking.roomName}</strong></p>
          <p>Guest: ${booking.userName}</p>
          <p>Stay: ${booking.nights} night(s) &bull; ${booking.noOfRoom} room(s)</p>
          <p>Total Payable: <strong>₹${Number(booking.paymentAmount).toLocaleString("en-IN")}</strong></p>
        `,
        icon: "success",
        confirmButtonColor: "#0F4C45",
      });

      toast.success("Room Booked Successfully");
      reset();
      navigate('/rooms');
    } catch (error) {
      toast.error(error || "Unable to complete booking");
    }
  };

  if (roomsLoading && !room) {
    return (
      <div className="booking-status-state">
        <h3>Loading Room Details...</h3>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="booking-status-state">
        <h1>Room Not Found</h1>
        <button className="booking-back-btn" onClick={() => navigate('/rooms')}>
          <IoArrowBack /> Browse All Rooms
        </button>
      </div>
    );
  }

  const maxGuestsAllowed = Number(room.noOfGuest) * watchNoOfRoom;

  return (
    <div className='booking-body'>
      <div className="booking-topbar">
        <button type="button" className="booking-back-btn" onClick={() => navigate(-1)}>
          <IoArrowBack /> Back
        </button>
        <span className="booking-brand">Armonia Resort & Spa</span>
      </div>

      <div className='booking-head'>
        <div className='book-room-img'>
          <img src={room.roomImage} alt={room.roomName} />
        </div>

        <div className='book-room-details'>
          <span className="booking-tag">RESERVATION</span>
          <p>{room.roomName}</p>
          <div className="booking-price-line">
            <b>₹{Number(room.roomPrice).toLocaleString("en-IN")}</b> / night
          </div>

          <div className='bookRoom-ex-detail'>
            <div className='bookRoom-detail'>
              <IoPersonOutline />
              <span>{room.noOfGuest} Guests / Room</span>
            </div>

            <div className='bookRoom-detail'>
              <MdOutlineBed />
              <span>{room.noOfBed} {room.nameOfBed}</span>
            </div>

            <div className='bookRoom-detail'>
              <LuSquareArrowOutUpRight />
              <span>{room.roomArea} m<sup>2</sup></span>
            </div>
          </div>
        </div>
      </div>

      <div className='booking-content-grid'>
        <div className='booking-form'>
          <h3>Guest & Stay Details</h3>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="booking-form-row">
              <div className="booking-field">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  {...register("userName", {
                    required: "Full name is required",
                    minLength: { value: 2, message: "Name must be at least 2 characters" },
                  })}
                />
                {errors.userName && <small className="booking-error">{errors.userName.message}</small>}
              </div>

              <div className="booking-field">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  {...register("email", {
                    required: "Email is required",
                  })}
                />
                {errors.email && <small className="booking-error">{errors.email.message}</small>}
              </div>
            </div>

            <div className="booking-form-row">
              <div className="booking-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  inputMode="numeric"
                  {...register("phoneNo", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Enter a valid 10-digit phone number",
                    },
                  })}
                />
                {errors.phoneNo && <small className="booking-error">{errors.phoneNo.message}</small>}
              </div>

              <div className="booking-field">
                <label>Number of Rooms</label>
                <select
                  {...register("noOfRoom", {
                    required: "Select rooms",
                    min: { value: 1, message: "At least 1 room required" },
                  })}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Room" : "Rooms"}
                    </option>
                  ))}
                </select>
                {errors.noOfRoom && <small className="booking-error">{errors.noOfRoom.message}</small>}
              </div>
            </div>

            <div className="booking-form-row">
              <div className="booking-field">
                <label>Check-In Date</label>
                <input
                  type="date"
                  min={today}
                  {...register("checkIn", {
                    required: "Check-in date is required",
                  })}
                />
                {errors.checkIn && <small className="booking-error">{errors.checkIn.message}</small>}
              </div>

              <div className="booking-field">
                <label>Check-Out Date</label>
                <input
                  type="date"
                  min={watchCheckIn || today}
                  {...register("checkOut", {
                    required: "Check-out date is required",
                    validate: (value) =>
                      !watchCheckIn ||
                      new Date(value) > new Date(watchCheckIn) ||
                      "Check-out must be after check-in",
                  })}
                />
                {errors.checkOut && <small className="booking-error">{errors.checkOut.message}</small>}
              </div>
            </div>

            <div className="booking-form-row">
              <div className="booking-field">
                <label>Number of Guests (Max {maxGuestsAllowed})</label>
                <input
                  type="number"
                  min={1}
                  max={maxGuestsAllowed}
                  {...register("noOfGuest", {
                    required: "Number of guests is required",
                    min: { value: 1, message: "At least 1 guest required" },
                    max: {
                      value: maxGuestsAllowed,
                      message: `Maximum ${maxGuestsAllowed} guests allowed for ${watchNoOfRoom} room(s)`,
                    },
                  })}
                />
                {errors.noOfGuest && <small className="booking-error">{errors.noOfGuest.message}</small>}
              </div>

              <div className="booking-field">
                <label>Special Requests (Optional)</label>
                <input
                  type="text"
                  placeholder="Airport pickup, extra pillows, sea view..."
                  {...register("specialRequest")}
                />
              </div>
            </div>

            <button
              type="submit"
              className="booking-submit-btn"
              disabled={isSubmitting || bookingLoading || summary.nights < 1}
            >
              <FaCalendarCheck />{" "}
              {isSubmitting || bookingLoading ? "Confirming Booking..." : "Confirm Reservation"}
            </button>
          </form>
        </div>

        <div className="booking-summary-card">
          <h3>Booking Summary</h3>
          <hr />
          <div className="summary-line">
            <span>Room Type</span>
            <b>{room.roomName}</b>
          </div>
          <div className="summary-line">
            <span>Rate per Night</span>
            <b>₹{Number(room.roomPrice).toLocaleString("en-IN")}</b>
          </div>
          <div className="summary-line">
            <span>Nights</span>
            <b>{summary.nights}</b>
          </div>
          <div className="summary-line">
            <span>Rooms</span>
            <b>{watchNoOfRoom}</b>
          </div>
          <hr />
          <div className="summary-total">
            <span>Total Amount</span>
            <b>₹{summary.total.toLocaleString("en-IN")}</b>
          </div>
          <p className="summary-note">
            Includes complimentary breakfast & welcome drink on arrival.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Booking;
