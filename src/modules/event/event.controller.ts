
import type { Request,Response } from "express";
import { eventService } from "./event.service";

const createEvent = async (req: Request, res: Response) => {
  try {
    
    const {id}=req.user 
    
    
    const result = await eventService.createEventToDb(req.body,id);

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



const getAllEvents=async(req:Request,res:Response)=>{


  try {
    
    const {search}=req.query
    
    
    const result = await eventService.getALLEventsToDb(search as string)

    res.status(201).json({
      success: true,
      message: "Events retrieved successfully",
      data: [result.rows]
    });
  } catch (error) {
    console.log(error);
    res.status(400).json();
  }

  

}



const getEvent=async(req:Request,res:Response)=>{
  

  try {
    const {id}=req.params
  
    
    const result = await eventService.getEventBySingleId(id as string)
    // console.log(result.rows[0],result.value.rows[0])
  
    res.status(201).json({
      success: true,
      message: "Events retrieved successfully",
      data: result
    });
  } catch (error) {
    console.log(error);
    res.status(400).json();
  }




}




const updateEvent=async(req:Request,res:Response)=>{
  

   try {

    const {id}=req.params
    
    // console.log(id)
    // const {id:userId}=req.user
    // console.log(userId,"hi")
    
  
    
    const result = await eventService.updateEventUsingPatch(req.body,id as string,req.user)
    

    

    res.status(200).json({
      success: true,
      message: "Events updated successfully",
      data: result?.rows[0]
    });
  } catch (error) {
    console.log(error);
    res.status(400).json();
  }


}



const deleteEvent=async(req:Request,res:Response)=>{

  
  try {
    const {id}=req.params
  
    
    const result = await eventService.deleteEventById(id as string,req.user)
    
  
    res.status(201).json({
      success: true,
      message: "Events deleted successfully",
      data: null
    });
  } catch (error) {
    console.log(error);
    res.status(400).json();
  }


}

export const eventController={
    createEvent,
    getAllEvents,
    getEvent,
    updateEvent,
    deleteEvent
}