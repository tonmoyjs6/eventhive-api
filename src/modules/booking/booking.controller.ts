import type{ Request,Response } from "express"
import { bookingService } from "./booking.service";

const createBooking=async(req:Request,res:Response)=>{


     try {
        
 
        
    const result = await bookingService.createBookingToDb(req.body,req.user)
    
        res.status(201).json({
          success: true,
          message: "Booking created successfully",
          data: result?.rows[0]
        });
      } catch (error) {
        console.log(error);
        res.status(400).json();
      }

}


const getUserBookings=async(req:Request,res:Response)=>{


  
     try {
        
 
        
    const result = await bookingService.getUserBookings(req.user)
    
        res.status(201).json({
          success: true,
          message: "Booking created successfully",
          data: result
        });
      } catch (error) {
        console.log(error);
        res.status(400).json();
      }

  

}

const cancelBooking=async(req:Request,res:Response)=>{
  
     try {
        const {id}=req.params
 
        
    const result = await bookingService.cancelBookingTodb(id as string,req.user)
    
        res.status(201).json({
          success: true,
          message: "Booking cancelled  successfully",
          data: result.rows[0]
        });
      } catch (error) {
        console.log(error);
        res.status(400).json();
      }


}

export const bookingController={
    createBooking,
    getUserBookings,
    cancelBooking
}