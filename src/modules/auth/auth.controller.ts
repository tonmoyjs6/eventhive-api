import type { NextFunction, Request, Response } from "express";

import { authService } from "./auth.service";
import { sendResponse } from "../../utils/sendResponse";


// user registration

const signup = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const result = await authService.createSignUpUser(req.body);
   

    sendResponse(res,200,true,"User registered successfully",result.rows[0])
  } catch (error) {
     next(error)
  }
};


// user login
const login = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const result = await authService.loginUser(req.body);

   
    sendResponse(res,200,true,"Login successful",result)
  } catch (error) {
     next(error)
  }
};


export const authController = {
  signup,
  login,
  
};
