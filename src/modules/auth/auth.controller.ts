import type { Request, Response } from "express";

import { authService } from "./auth.service";


// user registration

const signup = async (req: Request, res: Response) => {
  try {
    const result = await authService.createSignUpUser(req.body);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(400).json();
  }
};


// user login
const login = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginUser(req.body);

    res.status(201).json({
      success: true,
      message: " Login successful ",
      data: result,
    });
  } catch (error) {
    console.log(error);
    res.status(400).json();
  }
};


// event creation process
//! api route k events folder niye jabo 

const createEvent = async (req: Request, res: Response) => {
  try {
    
    const {id}=req.user 
    
    
    const result = await authService.createEventToDb(req.body,id);

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(400).json();
  }
};


//! api route k events folder niye jabo 
// Get all events

const getAllEvents=async(req:Request,res:Response)=>{


  try {
    
    const {search}=req.query
    
    
    const result = await authService.getALLEventsToDb(search as string)

    res.status(201).json({
      success: true,
      message: "Events retrieved successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(400).json();
  }

  

}

export const authController = {
  signup,
  login,
  createEvent,
  getAllEvents
};
