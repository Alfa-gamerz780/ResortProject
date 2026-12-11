import React, { useEffect } from 'react';
import './RoomView.css';

import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { getReview } from '../../features/ReviewSlice';
import { getRoom } from '../../features/RoomSlice';

import { IoPersonOutline } from "react-icons/io5";
import { LuSquareArrowOutUpRight } from "react-icons/lu";
import { MdOutlineBed } from "react-icons/md";

import {
  TiStarFullOutline,
  TiStarOutline,
} from "react-icons/ti";

import { FaCalendarAlt } from "react-icons/fa";

const RoomView = () => {
  const { id } = useParams();
  const location = useLocation();

  const { rooms, loading } = useSelector((state) => state.room);
  const room = rooms.find((r) => r._id === id);
  const reviewShow = useSelector((state) => state.review.reviews);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getReview());
    if (!rooms.length) {
      dispatch(getRoom());
    }
  }, [dispatch, rooms.length]);

  if (loading && !room) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#0F4C45' }}>
        <h3>Loading room details...</h3>
      </div>
    );
  }

  if (!room) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#0F4C45' }}>
        <h1>Room Not Found</h1>
        <button
          type='button'
          onClick={() => navigate('/rooms')}
          style={{
            marginTop: '1rem',
            border: 'none',
            backgroundColor: '#0F4C45',
            color: 'white',
            padding: '0.75rem 1.5rem',
            borderRadius: '12px',
            fontWeight: '600',
          }}
        >
          Back to Rooms
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className='view-room-div'>
        <div className='view-room-img'>
          <img src={room.roomImage} alt={room.roomName} />
        </div>

        <div className='view-room-info'>
          <div>
            <p>{room.roomName}</p>
            <div className='view-room-price'>
              <b>₹{room.roomPrice}</b> / night
            </div>

            <div className='viewRoom-ex-detail'>
              <div className='viewRoom-detail'>
                <IoPersonOutline />
                <span>{room.noOfGuest} Guests</span>
              </div>

              <div className='viewRoom-detail'>
                <MdOutlineBed />
                <span>{room.noOfBed} {room.nameOfBed}</span>
              </div>

              <div className='viewRoom-detail'>
                <LuSquareArrowOutUpRight />
                <span>{room.roomArea} m<sup>2</sup></span>
              </div>
            </div>

            <hr />

            <span>{room.roomDescription}</span>
          </div>

          <div className='room-view-book'>
            <button
              type='button'
              onClick={() => navigate(`/roomBook/${id}`, { state: location.state })}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      <div className='review-card-div'>
        {reviewShow?.slice(0, 4).map((review) => {
          const rating = Number(review.rating) || 5;
          return (
            <div className="review-card" key={review._id}>
              <div className="review-star mb-4">
                {[1, 2, 3, 4, 5].map((star) =>
                  star <= rating ? (
                    <TiStarFullOutline key={star} className="star" />
                  ) : (
                    <TiStarOutline key={star} className="star" />
                  )
                )}
              </div>

              <p>{review.message}</p>

              <hr />

              <p><b>{review.name}</b></p>

              <div className="card-date-stayed">
                <FaCalendarAlt />
                <span>
                  {new Date(review.createdAt).toLocaleString("en-IN", {
                    timeZone: "Asia/Kolkata",
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RoomView;
