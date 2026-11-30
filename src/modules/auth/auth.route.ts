import { Router } from "express";
import { authController } from "./auth.controller";
import { authMiddleWare } from "../../middleware/auth.middleware";


const router=Router()

router.post("/signup",authController.signup)

router.post("/login",authController.login)




export  const authRouter=router