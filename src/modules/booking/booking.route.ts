import { Router } from "express";
import { bookingController } from "./booking.controller";
import { authMiddleWare } from "../../middleware/auth.middleware";
// import { authMiddleWare } from "../../middleware/auth.middleware";


const router=Router()

router.post("/",authMiddleWare("attendee","organizer"),bookingController.createBooking)
router.get("/",authMiddleWare("attendee"),bookingController.getUserBookings)



export const bookingRouter=router