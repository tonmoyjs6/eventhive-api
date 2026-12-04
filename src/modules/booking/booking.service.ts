import { log } from "console";
import { pool } from "../../config/db";
import { availableSeats } from '../../utils/event';
import AppError from "../../utils/appError";

const createBookingToDb = async (payload: any, user: any) => {
  const { event_id, tickets_booked } = payload;


  // 1stFind the event by event_id. If not found, return 404 Not Found.

  const findEvent = await pool.query(
    `
        SELECT * FROM events WHERE id=$1
        
        `,
    [event_id],
  );


  
  if (findEvent.rowCount== 0) {
    throw new AppError("Not Found",404 )
  }




  if (findEvent.rows[0].organizer_id === user.id) {
   

    throw new AppError("Forbidden",403)
  }

  const newDate = new Date();

  if (new Date(findEvent.rows[0].date) < newDate) {
     throw new AppError("Bad Request",400)
  }

  if (findEvent.rows[0].available_seats < Number(tickets_booked)) {
    throw new AppError("Bad Request",400)
  }

  const total_price = findEvent.rows[0].price * Number(tickets_booked);

  const decrement = findEvent.rows[0].available_seats - Number(tickets_booked);


  const result = await pool.query(
    `INSERT INTO bookings(event_id,attendee_id,tickets_booked,total_price)

    VALUES($1,$2,$3,$4) RETURNING *
    
    
    
    `,
    [event_id, user.id, tickets_booked, total_price]


   
  );

   const updateEvent= await pool.query(`
      UPDATE events 
      SET 
      available_seats=$1
   
      
      WHERE id=$2 RETURNING *
      
      `,[decrement,event_id])
      console.log(updateEvent)

  return result;
};

const getUserBookings = async (user: any) => {

  if(!user){
    throw new AppError("missing/invalid token",401)
  }

  const query = await pool.query(
    `
    SELECT
  bookings.*,
  events.id AS event_id,
  events.title,
  events.location
FROM bookings
JOIN events ON bookings.event_id = events.id
WHERE bookings.attendee_id = $1
ORDER BY bookings.created_at DESC;
        `,
    [user.id],
  );

  const response = query.rows.map((row) => {
    return {
      id: row.id,
      event: {
        id: row.event_id,
        title: row.title,
        date: row.date,
        location: row.location,
      },
      tickets_booked: row.tickets_booked,
      total_price: row.total_price,
      status: row.status,
      created_at: row.created_at,
    };
  });

  return response
}


const cancelBookingTodb=async(id:string,user:any)=>{



const {id:userId}=user


const booking= await pool.query(
  `SELECT * FROM bookings WHERE id=$1`,[id]
)


if(booking.rowCount===0){
  throw new AppError(" booking not found ",404)
}

if(booking.rows[0].attendee_id !==userId ){
   throw new AppError(" invalid id",400)
}

if(booking.rows[0].status=="cancelled"){
  throw new AppError(" already cancelled",409)
}


const event= await pool.query(
  `SELECT * from events WHERE id=$1`,[booking.rows[0].event_id]
)

const todaydate=new Date()


if(event.rows[0].date<= todaydate){

   throw new AppError(" event already passed  ",400)
}





const totalSeats=Number(event.rows[0].total_seats)
const availableSeats=Number(event.rows[0].available_seats)+Number(booking.rows[0].tickets_booked)
console.log(totalSeats,availableSeats)

if(totalSeats <= availableSeats){
  

  throw new AppError("Conflict",409)
}
const updateBooking=await pool.query(
  `UPDATE bookings 
    SET 
    status='cancelled' WHERE id=$1 RETURNING *


  `,[booking.rows[0].id]
)







const eventUpdate=await pool.query(`

  UPDATE events 
  SET 
  available_seats=$1 WHERE id = $2 RETURNING *

  
  
  
  `,[availableSeats,event.rows[0].id])

  return updateBooking




}




export const bookingService = {
  createBookingToDb,
  getUserBookings,
  cancelBookingTodb
};
