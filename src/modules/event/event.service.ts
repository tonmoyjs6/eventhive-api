import { pool } from "../../config/db"
import { availableSeats } from '../../utils/event';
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

    

const {title, description, category, date, location, total_seats, price}=payload

    const eventExist= await pool.query(
        `SELECT * FROM events WHERE id=$1`,[id]
    )
   if(eventExist.rowCount==0){
     return
   }


   if(eventExist.rows[0].organizer_id!==userId){
    return 
   }

//    todo
// count the confirmed ticket
// req.body jodi total_seats thake



let countToConfirmedTicket= await pool.query(
    `SELECT SUM(tickets_booked) FROM bookings WHERE 
    status='confirmed' AND event_id=$1`,[id]
)


let alreadySeats
let sell=Number(countToConfirmedTicket.rows[0].sum ??0)


if(total_seats !==undefined){


if(sell==null){
    alreadySeats=availableSeats(0,Number(total_seats))
}

else{
    alreadySeats=availableSeats(sell,Number(total_seats))
}

}
else{
    alreadySeats=null
}


console.log(sell,total_seats,alreadySeats)

if(total_seats===0){
    return
}




if(total_seats){
    alreadySeats=availableSeats(countToConfirmedTicket.rows[0].sum,total_seats)
    

}


const result=await pool.query(
    `UPDATE events 
        SET
    title=COALESCE($1,title),    
    description=COALESCE($2,description),
    category=COALESCE($3,category),
    date=COALESCE($4,date),
    location=COALESCE($5,location),
    total_seats=COALESCE($6,total_seats),
    available_seats=COALESCE($7,available_seats),
   
    price=COALESCE($8,price)

    WHERE id=$9

    RETURNING *

    
    
    
    `,[title, description, category, date, 
        location,total_seats,alreadySeats,price,id]
)


return result
   
}


const deleteEventById=async(id:string,user:any)=>{
    

    const confirmedBokkingExist= await pool.query(
        `SELECT status FROM bookings WHERE event_id=$1 and status='confirmed'`,[id]
    )

    
    if(confirmedBokkingExist.rowCount ===0){
        const result= await pool.query(`

            DELETE FROM events WHERE id=$1
            
            `,[id])

            

    }
    else{
        return
    }



}


export const eventService={
    createEventToDb,
    getALLEventsToDb,
    getEventBySingleId,
    updateEventUsingPatch,
    deleteEventById

}