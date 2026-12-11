import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import './Check.css';

const Check = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const today = new Date().toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || '');
  const [checkOut, setCheckOut] = useState(searchParams.get('checkOut') || '');
  const [guests, setGuests] = useState(searchParams.get('guests') || '');
  const [rooms, setRooms] = useState(searchParams.get('rooms') || '');

  const handleCheckAvailability = () => {
    if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn)) {
      toast.error('Check-out date must be after check-in date');
      return;
    }

    const params = new URLSearchParams();
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests);
    if (rooms) params.set('rooms', rooms);

    const queryString = params.toString();
    navigate(queryString ? `/rooms?${queryString}` : '/rooms');
  };

  return (
    <div>
      <div id='check-section'>
        <div id='check-in-div'>
          <div className='check-in-option'>
            <i className='bi bi-calendar'></i>
            <div>
              <p>Check In</p>
              <input
                type="date"
                min={today}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
          </div>

          <div className='check-in-option'>
            <i className='bi bi-calendar'></i>
            <div>
              <p>Check Out</p>
              <input
                type="date"
                min={checkIn || today}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>

          <div className='check-in-option'>
            <i className='bi bi-person'></i>
            <div>
              <p>Guests</p>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              >
                <option value="">Select</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <option key={num} value={num}>
                    {num} Person
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className='check-in-option'>
            <i className='bi bi-hospital'></i>
            <div>
              <p>Rooms</p>
              <select
                value={rooms}
                onChange={(e) => setRooms(e.target.value)}
              >
                <option value="">Select</option>
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num} Room
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <button id='check-btn' type="button" onClick={handleCheckAvailability}>
          Check Availability
        </button>
      </div>
    </div>
  );
};

export default Check;
