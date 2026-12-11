import React, { useEffect, useState } from 'react';
import './Staff.css';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { addStaff, deleteStaff, getAdmin, updateStaff } from '../../features/authSlice';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import { FaUserTie, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaIdCard } from "react-icons/fa";

const Staff = () => {
  const [listMode, setListMode] = useState(true);
  const [selectedStaff, setSelectedStaff] = useState(null);

  const dispatch = useDispatch();
  const { staff, user, actionLoading } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    dispatch(getAdmin());
  }, [dispatch]);

  useEffect(() => {
    if (selectedStaff) {
      reset({
        empName: selectedStaff.empName,
        empAge: selectedStaff.empAge,
        empPhoneNo: selectedStaff.empPhoneNo,
        empAadharNo: selectedStaff.empAadharNo,
        empEmail: selectedStaff.empEmail,
        empAddress: selectedStaff.empAddress,
        role: selectedStaff.role,
        password: "",
      });
    }
  }, [selectedStaff, reset]);

  const onSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        empAge: Number(data.empAge),
        empPhoneNo: Number(data.empPhoneNo),
        empAadharNo: Number(data.empAadharNo),
      };

      if (selectedStaff) {
        if (!payload.password) {
          delete payload.password;
        }
        await dispatch(updateStaff({ id: selectedStaff._id, data: payload })).unwrap();
        toast.success("Staff Updated Successfully");
      } else {
        await dispatch(addStaff(payload)).unwrap();
        toast.success("Staff Added Successfully");
      }

      reset({});
      setSelectedStaff(null);
      setListMode(true);
      dispatch(getAdmin());
    } catch (error) {
      toast.error(error || (selectedStaff ? "Can't Update Staff" : "Can't Add Staff"));
    }
  };

  const handleDelete = async (id) => {
    try {
      const result = await Swal.fire({
        title: "Warning",
        text: "Want to remove this staff member?",
        icon: "warning",
        showCancelButton: true,
      });

      if (result.isConfirmed) {
        await dispatch(deleteStaff(id)).unwrap();
        toast.success("Staff Removed Successfully");
      }
    } catch (error) {
      toast.error(error || "Can't remove staff");
    }
  };

  return (
    <div>
      <div className='staff-nav'>
        <button
          type='button'
          onClick={() => setListMode(true)}
          style={{ color: listMode ? "#C89B3C" : "black" }}
        >
          Staff List
        </button>
        <button
          type='button'
          onClick={() => {
            setSelectedStaff(null);
            reset({});
            setListMode(false);
          }}
          style={{ color: listMode ? "black" : "#C89B3C" }}
        >
          {selectedStaff ? "Edit Staff" : "Add Staff"}
        </button>
      </div>

      {listMode ? (
        <div className='staff-card-outer'>
          {actionLoading && staff.length === 0 ? (
            <p className='staff-empty'>Loading staff...</p>
          ) : staff.length === 0 ? (
            <p className='staff-empty'>No staff records found.</p>
          ) : (
            staff.map((member) => (
              <div className='staff-card' key={member._id}>
                <div className='staff-card-head'>
                  <div>
                    <b>{member.empName}</b>
                    <span className='staff-role-badge'>
                      <FaUserTie /> {member.role}
                    </span>
                  </div>
                  <small>Age: {member.empAge}</small>
                </div>

                <hr />

                <div className='staff-card-details'>
                  <p><FaEnvelope /> {member.empEmail}</p>
                  <p><FaPhoneAlt /> {member.empPhoneNo}</p>
                  <p><FaIdCard /> Aadhar: {member.empAadharNo}</p>
                  <p><FaMapMarkerAlt /> {member.empAddress}</p>
                </div>

                <div className='staff-btn'>
                  <button
                    type='button'
                    id='staff-edit-btn'
                    onClick={() => {
                      setSelectedStaff(member);
                      setListMode(false);
                    }}
                  >
                    Edit
                  </button>
                  {String(user?.id) !== String(member._id) && (
                    <button
                      type='button'
                      id='staff-del-btn'
                      onClick={() => handleDelete(member._id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div style={{ width: '100%' }}>
          <form className='staff-form' onSubmit={handleSubmit(onSubmit)}>
            <div className='staff-form-input'>
              <div className='staff-field'>
                <input
                  type="text"
                  placeholder='Employee Name'
                  {...register("empName", { required: "Employee name is required" })}
                />
                {errors.empName && <small className='staff-error'>{errors.empName.message}</small>}
              </div>

              <div className='staff-field'>
                <input
                  type="number"
                  placeholder='Age'
                  {...register("empAge", {
                    required: "Age is required",
                    min: { value: 18, message: "Minimum age is 18" },
                  })}
                />
                {errors.empAge && <small className='staff-error'>{errors.empAge.message}</small>}
              </div>
            </div>

            <div className='staff-form-input'>
              <div className='staff-field'>
                <input
                  type="number"
                  placeholder='Phone Number (10 digits)'
                  {...register("empPhoneNo", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Enter a valid 10-digit phone number",
                    },
                  })}
                />
                {errors.empPhoneNo && <small className='staff-error'>{errors.empPhoneNo.message}</small>}
              </div>

              <div className='staff-field'>
                <input
                  type="number"
                  placeholder='Aadhar Number (12 digits)'
                  {...register("empAadharNo", {
                    required: "Aadhar number is required",
                    pattern: {
                      value: /^[0-9]{12}$/,
                      message: "Enter a valid 12-digit Aadhar number",
                    },
                  })}
                />
                {errors.empAadharNo && <small className='staff-error'>{errors.empAadharNo.message}</small>}
              </div>
            </div>

            <div className='staff-form-input'>
              <div className='staff-field'>
                <input
                  type="email"
                  placeholder='Employee Email'
                  {...register("empEmail", { required: "Email is required" })}
                />
                {errors.empEmail && <small className='staff-error'>{errors.empEmail.message}</small>}
              </div>

              <div className='staff-field'>
                <input
                  type="password"
                  placeholder={selectedStaff ? 'New Password (optional)' : 'Password (min 8 chars)'}
                  {...register("password", {
                    required: selectedStaff ? false : "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters",
                    },
                  })}
                />
                {errors.password && <small className='staff-error'>{errors.password.message}</small>}
              </div>
            </div>

            <div className='staff-form-input'>
              <div className='staff-field'>
                <select
                  {...register("role", { required: "Role is required" })}
                  defaultValue=""
                >
                  <option value="" disabled>Select Role</option>
                  <option value="Admin">Admin</option>
                  <option value="Manager">Manager</option>
                  <option value="Receptionist">Receptionist</option>
                  <option value="Staff">Staff</option>
                </select>
                {errors.role && <small className='staff-error'>{errors.role.message}</small>}
              </div>

              <div className='staff-field'>
                <input
                  type="text"
                  placeholder='Address'
                  {...register("empAddress", { required: "Address is required" })}
                />
                {errors.empAddress && <small className='staff-error'>{errors.empAddress.message}</small>}
              </div>
            </div>

            <div className='staff-form-actions'>
              <button disabled={isSubmitting} type='submit'>
                {selectedStaff ? "Update Staff" : "Add Staff"}
              </button>
              {selectedStaff && (
                <button
                  type='button'
                  className='staff-cancel-btn'
                  onClick={() => {
                    setSelectedStaff(null);
                    reset({});
                    setListMode(true);
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Staff;
