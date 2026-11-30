import { Router } from "express";
import { authController } from "./auth.controller";
import { authMiddleWare } from "../../middleware/auth.middleware";


const router=Router()

router.post("/signup",authController.signup)

router.post("/login",authController.login)

router.post("/events",authMiddleWare("organizer"),authController.createEvent)

router.get("/events",authController.getAllEvents)



export  const authRouter=router