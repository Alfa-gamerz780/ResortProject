import React, { useEffect } from 'react'
import './Review.css'
import { FaCalendarDays } from "react-icons/fa6";
import { TiStarFullOutline, TiStarOutline } from "react-icons/ti";
import { useDispatch, useSelector } from "react-redux";
import { dropReview, getReview } from '../../features/reviewSlice';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

const Review = () => {
  const reviewShow = useSelector((state) => state.review.reviews);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getReview())
  }, [dispatch]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Warning",
      text: "Want to delete this review",
      icon: "warning",
      showCancelButton: true,
    });

    if (result.isConfirmed) {
      try {
        await dispatch(dropReview(id)).unwrap();
        toast.success("Review Deleted Successfully");
      } catch (error) {
        toast.error(error || "Can't Delete Review");
      }
    }
  };

  return (
    <div>
      <div style={{ height: '3rem' }}></div>

      <div className="review-card-outer">
        {reviewShow?.length === 0 ? (
          <p className="admin-empty-list">No guest reviews yet.</p>
        ) : (
          reviewShow?.map((review) => {
          const stars = Number(review.rating) || 5;
          return (
            <div className="review-card" key={review._id}>
              <b>{review.name}</b>
              <small>{review.email}</small>
              <div style={{ color: "#C89B3C", fontSize: "1.25rem", marginTop: "0.3rem" }}>
                {[1, 2, 3, 4, 5].map((s) =>
                  s <= stars ? <TiStarFullOutline key={s} /> : <TiStarOutline key={s} />
                )}
              </div>
              <hr />
              <div>
                <p>{review.message}</p>
              </div>
              <hr />
              <span>
                <FaCalendarDays />
                {new Date(review.createdAt).toLocaleString("en-IN", {
                  timeZone: "Asia/Kolkata",
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
              <div className='del-btn'>
                <button
                  className='text-light'
                  onClick={() => handleDelete(review._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })
        )}
      </div>
    </div>
  )
}

export default Review
