import Booking from "../Models/booking.model.js";
import Room from "../Models/room.model.js";

const createBooking = async (req, res) => {
    try {
        const {
            roomId,
            userName,
            email,
            phoneNo,
            checkIn,
            checkOut,
            noOfGuest,
            noOfRoom = 1,
            specialRequest = "",
        } = req.body;

        if (!roomId || !userName || !email || !phoneNo || !checkIn || !checkOut || !noOfGuest) {
            return res.status(400).json({
                success: false,
                message: "All required booking fields must be provided",
            });
        }

        const room = await Room.findById(roomId);
        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Selected room not found",
            });
        }

        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkOut);

        if (Number.isNaN(checkInDate.getTime()) || Number.isNaN(checkOutDate.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Invalid check-in or check-out date",
            });
        }

        const diffMs = checkOutDate.getTime() - checkInDate.getTime();
        const nights = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

        if (nights < 1) {
            return res.status(400).json({
                success: false,
                message: "Check-out date must be after check-in date",
            });
        }

        const roomCount = Math.max(1, Number(noOfRoom) || 1);
        const guestCount = Number(noOfGuest);
        const maxGuests = Number(room.noOfGuest) * roomCount;

        if (guestCount < 1 || guestCount > maxGuests) {
            return res.status(400).json({
                success: false,
                message: `Selected room(s) accommodate up to ${maxGuests} guests`,
            });
        }

        const paymentAmount = Number(room.roomPrice) * nights * roomCount;

        const booking = await Booking.create({
            roomId: room._id,
            roomName: room.roomName,
            userName,
            email,
            phoneNo: String(phoneNo),
            checkIn: checkInDate,
            checkOut: checkOutDate,
            noOfGuest: guestCount,
            noOfRoom: roomCount,
            nights,
            paymentAmount,
            specialRequest,
            status: "Confirmed",
        });

        return res.status(201).json({
            success: true,
            message: "Room Booked Successfully",
            data: booking,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Can't Complete Booking",
            error: error.message,
        });
    }
};

const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("roomId", "roomName roomPrice roomImage")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Fetched Bookings",
            bookings,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Can't Fetch Bookings",
            error: error.message,
        });
    }
};

const updateBookingStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = ["Confirmed", "CheckedIn", "CheckedOut", "Cancelled"];
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking status",
            });
        }

        const booking = await Booking.findByIdAndUpdate(
            id,
            { status },
            { returnDocument: 'after' }
        ).populate("roomId", "roomName roomPrice roomImage");

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Booking Status Updated",
            data: booking,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Can't Update Booking Status",
            error: error.message,
        });
    }
};

const deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Booking.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Booking not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Booking Deleted Successfully",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Can't Delete Booking",
            error: error.message,
        });
    }
};

export { createBooking, getAllBookings, updateBookingStatus, deleteBooking };
