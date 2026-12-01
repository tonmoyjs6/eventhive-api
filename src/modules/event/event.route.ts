import { Router } from "express";
import { eventController } from "./event.controller";
import { authMiddleWare } from "../../middleware/auth.middleware";


const router=Router()

router.post("/",authMiddleWare("organizer"),eventController.createEvent)

router.get("/",eventController.getAllEvents)

router.get("/:id",eventController.getEvent)



router.patch("/:id",authMiddleWare("organizer"),eventController.updateEvent)

router.delete("/:id",authMiddleWare("organizer"),eventController.deleteEvent)



export const eventRouter=router