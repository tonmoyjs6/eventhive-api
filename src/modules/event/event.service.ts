import { pool } from "../../config/db"
import type { IEvents } from "./event.interface"


const createEventToDb=async(payload:IEvents,id:number)=>{


    const { title,description,category,date,location,total_seats,price}=payload



    const result=await pool.query(
        `INSERT INTO events(
        title,description,category,date,location,total_seats,available_seats,price,organizer_id) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,[ title,description,category,date,location,total_seats,total_seats,price,id]
    )

    return result



}





const getALLEventsToDb=async(search:string | undefined)=>{

    if(search){
        const result=await pool.query(`
            SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $2 ORDER BY created_at DESC
            
            
            `,[`%${search}%`,`%${search}%`])

        return result    
    }
    else{
        const result=await pool.query(`
            SELECT * FROM events 
            
            
            `)

        return result    
    }


}



const getEventBySingleId=async(id:string)=>{

    const getEvents=await pool.query(
        `SELECT * FROM events WHERE id=$1`,[id]
    )

    // delete getEvents.rows[0].created_at
    // delete getEvents.rows[0].updated_at


    const getOrganizer= await pool.query(
        `SELECT * FROM users WHERE id=${getEvents.rows[0].organizer_id}`
    )
    
    delete getOrganizer.rows[0].password
    delete getOrganizer.rows[0].role
    delete getOrganizer.rows[0].created_at
    delete getOrganizer.rows[0].updated_at


    const {created_at,updated_at,...remaining}=getEvents.rows[0]

    const allData={
        ...remaining,
        organizer:getOrganizer.rows[0],
        created_at,
        updated_at
    }

    return allData

}


// update


const updateEventUsingPatch=async(payload:any,id:string,user:any)=>{
    const {id:userId,email}=user
    

    const eventExist= await pool.query(
        `SELECT * FROM events WHERE id=$1`,[id]
    )
   if(eventExist.rowCount==0){
     return
   }

   const organizerExist= await pool.query(`
    SELECT * FROM users WHERE id=$1
    `,[userId])

   if(organizerExist.rows[0].email!==email){
    return
   }
}

export const eventService={
    createEventToDb,
    getALLEventsToDb,
    getEventBySingleId,
    updateEventUsingPatch

}