import React, { useEffect } from 'react'
import './Quarry.css'
import { useDispatch, useSelector } from "react-redux";
import { deleteQuarry, getQuarry } from '../../features/quarrySlice';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

import { FaCalendarDays } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";

const Quarry = () => {
    const quarryShow = useSelector((state) => state.quarry.quarries);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getQuarry());
    }, [dispatch]);

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Warning",
            text: "Want to delete this query",
            icon: "warning",
            showCancelButton: true,
        });

        if (result.isConfirmed) {
            try {
                await dispatch(deleteQuarry(id)).unwrap();
                toast.success("Query Deleted Successfully");
            } catch (error) {
                toast.error(error || "Can't Delete Query");
            }
        }
    };

    return (
        <div>
            <div style={{ height: '3rem' }}></div>

            <div className="quarry-card-outer">
                {quarryShow?.length === 0 ? (
                    <p className="admin-empty-list">No guest queries yet.</p>
                ) : (
                    quarryShow?.map((quarry) => (
                    <div className="quarry-card" key={quarry._id}>
                        <b>{quarry.name}</b>
                        <small>{quarry.email}</small>
                        {quarry.phoneNo && (
                            <small className='quarry-phone'>
                                <FaPhoneAlt /> {quarry.phoneNo}
                            </small>
                        )}
                        <hr />
                        {quarry.subject && (
                            <p className='quarry-subject'><b>Subject:</b> {quarry.subject}</p>
                        )}
                        <div>
                            <p>{quarry.message}</p>
                        </div>
                        <hr />
                        <span>
                            <FaCalendarDays />
                            {new Date(quarry.createdAt).toLocaleString("en-IN", {
                                timeZone: "Asia/Kolkata",
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                            })}
                        </span>
                        <div className='del-btn'>
                            <button
                                className='text-light'
                                onClick={() => handleDelete(quarry._id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))
                )}
            </div>
        </div>
    )
}

export default Quarry;
