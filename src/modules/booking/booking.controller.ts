import type{ Request,Response } from "express"
import { bookingService } from "./booking.service";
import { sendResponse } from "../../utils/sendResponse";

const createBooking=async(req:Request,res:Response)=>{


     try {
        
 
        
    const result = await bookingService.createBookingToDb(req.body,req.user)
    
        
        
    sendResponse(res,201,true,"Booking created successfully",result?.rows[0])
      } catch (error) {
        console.log(error);
        res.status(400).json();
      }

}


const getUserBookings=async(req:Request,res:Response)=>{


  
     try {
        
 
        
    const result = await bookingService.getUserBookings(req.user)
    
        

      sendResponse(res,200,true,"Bookings retrieved successfully",result)

      } catch (error) {
        console.log(error);
        res.status(400).json();
      }

  

}

const cancelBooking=async(req:Request,res:Response)=>{
  
     try {
        const {id}=req.params
 
        
    const result = await bookingService.cancelBookingTodb(id as string,req.user)
    
      

      sendResponse(res,200,true,"Booking cancelled successfully",result.rows[0])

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