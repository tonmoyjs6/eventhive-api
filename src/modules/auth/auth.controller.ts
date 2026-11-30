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


export const authController = {
  signup,
  login,
  
};
