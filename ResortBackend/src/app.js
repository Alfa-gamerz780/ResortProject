import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';


import reviewRouter from './Routes/review.routes.js';
import adminRouter from './Routes/admin.route.js';
import quarryRouter from './Routes/quarry.routes.js'
import roomRouter from './Routes/room.routes.js';
import bookingRouter from './Routes/booking.routes.js';

const app = express();
app.set("trust proxy", 1);


app.use(cors({
    origin: (origin, callback) => {
        const isAllowedOrigin =
            !origin ||
            /^http:\/\/localhost:\d+$/.test(origin) ||
            /^http:\/\/127\.0\.0\.1:\d+$/.test(origin) ||
            origin === "https://resortproject-rx20.onrender.com" ||
            origin === "https://resort-project-2v8s.vercel.app"||
            origin === "https://resort-project-v1ln.vercel.app/";

        if (isAllowedOrigin) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS: " + origin));
        }
    },
    credentials: true,
}));



app.use(express.json({limit: "16kb"}));

app.use(express.urlencoded({extended: true, limit: "16kb"}));

app.use(express.static("public"));

app.use(cookieParser());

// review router
app.use('/api/review', reviewRouter);

// admin router
app.use('/api/admin', adminRouter);

//quarry router
app.use('/api/quarry', quarryRouter);

//room router
app.use('/api/room', roomRouter);

//booking router
app.use('/api/booking', bookingRouter);


export default app
