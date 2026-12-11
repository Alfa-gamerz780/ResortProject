import React, { useEffect } from 'react';
import './Rooms.css';
import Check from '../Check-Availability/Check';

import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { RiPriceTag2Line, RiPriceTag3Fill } from "react-icons/ri";
import { MdOutlineFreeBreakfast, MdOutlineBed } from "react-icons/md";
import { FaCalendarCheck } from "react-icons/fa";
import { FaWineGlass } from "react-icons/fa6";
import { IoPersonOutline } from "react-icons/io5";
import { LuSquareArrowOutUpRight } from "react-icons/lu";
import { getRoom } from '../../features/RoomSlice';

const Rooms = () => {
  const { rooms, loading } = useSelector((state) => state.room);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    dispatch(getRoom());
  }, [dispatch]);

  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guestsParam = Number(searchParams.get('guests')) || 0;
  const roomsParam = Number(searchParams.get('rooms')) || 1;

  const hasFilters = Boolean(checkIn || checkOut || guestsParam || searchParams.get('rooms'));

  const filteredRooms = rooms?.filter((room) => {
    if (!guestsParam) return true;
    return Number(room.noOfGuest) * roomsParam >= guestsParam;
  });

  const scrollToRooms = () => {
    const el = document.getElementById('room-card-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRoomClick = (roomId) => {
    navigate(`../roomView/${roomId}`, {
      state: {
        checkIn,
        checkOut,
        guests: guestsParam || undefined,
        rooms: searchParams.get('rooms') ? roomsParam : undefined,
      },
    });
  };

  return (
    <div>
      <div className='room-hero-div'>
        <div className='room-hero-txt'>
          <span><b>Rooms & Suites</b></span>
          <p>Stay in Comfort, Wake in <span>Paradise</span></p>
          <span style={{ color: 'black' }}>
            Discover a collection of elegantly designed rooms and suites that blend modern luxury with natural beauty. Whether it's a romantic escape or a family vacation, have the perfect stay for you.
          </span>
        </div>

        <div className='room-hero-img'>
          <div id='room-hero-tag'>
            <span>Your perfect escape</span>
            <br />
            <p><b>Awaits you</b></p>
          </div>
        </div>
      </div>

      <hr style={{ width: '90%', justifySelf: 'center', color: '#C89B3C' }} />

      <div>
        <Check />
      </div>

      <hr style={{ width: '90%', justifySelf: 'center', color: '#C89B3C' }} />

      <div>
        <div id='room-card-section'>
          <div className='room-section-header'>
            <h2>Explore Our Room</h2>
            {hasFilters && (
              <div className='room-filter-banner'>
                <span>
                  Showing {filteredRooms.length} room(s)
                  {guestsParam ? ` for ${guestsParam} guest(s)` : ''}
                  {searchParams.get('rooms') ? ` across ${roomsParam} room(s)` : ''}
                  {checkIn && checkOut ? ` (${checkIn} to ${checkOut})` : ''}
                </span>
                <button
                  type='button'
                  className='clear-filter-btn'
                  onClick={() => setSearchParams({})}
                >
                  Clear Filter
                </button>
              </div>
            )}
          </div>

          {loading && !rooms.length ? (
            <p className='rooms-empty-msg'>Loading available rooms...</p>
          ) : filteredRooms?.length === 0 ? (
            <div className='rooms-empty-msg'>
              <p>No rooms match your selected guest capacity.</p>
              {hasFilters && (
                <button
                  type='button'
                  className='clear-filter-btn'
                  onClick={() => setSearchParams({})}
                >
                  Show All Rooms
                </button>
              )}
            </div>
          ) : (
            <div className='room-card-div'>
              {filteredRooms?.map((room) => (
                <div
                  className="room-card"
                  key={room._id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleRoomClick(room._id)}
                >
                  <div className='room-card-img'>
                    <img src={room.roomImage} alt={room.roomName} />
                  </div>

                  <div style={{ padding: '0 1.5rem 1rem' }}>
                    <div className='room-card-info'>
                      <span>{room.roomName}</span>
                      <p><b>₹{room.roomPrice}/</b>night</p>
                    </div>

                    <div className='room-ex-detail'>
                      <div className='room-detail'>
                        <IoPersonOutline />
                        <span>{room.noOfGuest} Guests</span>
                      </div>

                      <div className='room-detail'>
                        <MdOutlineBed />
                        <span>{room.nameOfBed}</span>
                      </div>

                      <div className='room-detail'>
                        <LuSquareArrowOutUpRight />
                        <span>{room.roomArea} m<sup>2</sup></span>
                      </div>
                    </div>

                    <p className='room-dec'>{room.roomDescription}.</p>

                    <button type='button'>
                      View Details <i className="bi bi-arrow-right"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <hr style={{ width: '90%', justifySelf: 'center', color: '#C89B3C' }} />

      <div className='benefits-div'>
        <div id='benefit-div-txt'>
          <div className='benefit-head'>
            <div>
              <RiPriceTag3Fill id='dis-tag' />
            </div>
            <div>
              <span>Exclusive Benefits</span>
              <p>Book Direct & Save More</p>
            </div>
          </div>

          <div className='benefit-grid'>
            <div className='benefit-g-item'>
              <div className='benefit-g-tag'>
                <RiPriceTag2Line />
              </div>
              <div>
                <b>Best Price</b><br />
                <span>Guarantee</span>
              </div>
            </div>

            <div className='benefit-g-item'>
              <div className='benefit-g-tag'>
                <MdOutlineFreeBreakfast />
              </div>
              <div>
                <b>Free Breakfast</b><br />
                <span>Every Morning</span>
              </div>
            </div>

            <div className='benefit-g-item'>
              <div className='benefit-g-tag'>
                <FaCalendarCheck />
              </div>
              <div>
                <b>Late Checkout</b><br />
                <span>(Subject to availability)</span>
              </div>
            </div>

            <div className='benefit-g-item'>
              <div className='benefit-g-tag'>
                <FaWineGlass />
              </div>
              <div>
                <b>Welcome Drink</b><br />
                <span>On Arrival</span>
              </div>
            </div>
          </div>
        </div>

        <div id='benefit-vr'></div>

        <div className='benefit-book-txt'>
          <b>Ready to experience Armonia?</b>
          <p>Book your stay directly with us and enjoy exclusive perks and unforgettable memories</p>
          <button type='button' onClick={scrollToRooms}>
            Book Your Stay <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Rooms;
