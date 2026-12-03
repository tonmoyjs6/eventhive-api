import { Router } from "express";
import { bookingController } from "./booking.controller";
import { authMiddleWare } from "../../middleware/auth.middleware";
import { authController } from "../auth/auth.controller";
// import { authMiddleWare } from "../../middleware/auth.middleware";


const router=Router()

router.post("/",authMiddleWare("attendee","organizer"),bookingController.createBooking)
router.get("/",authMiddleWare("attendee"),bookingController.getUserBookings)

router.patch("/:id/cancel",authMiddleWare("attendee","organizer"),bookingController.cancelBooking)



export const bookingRouter=router