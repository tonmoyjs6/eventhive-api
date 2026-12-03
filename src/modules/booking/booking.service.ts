import { log } from "console";
import { pool } from "../../config/db";
import { availableSeats } from '../../utils/event';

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
    throw new Error("row te kisu nai")
  }




  if (findEvent.rows[0].organizer_id === user.id) {
   

    throw new Error("nai kesu")
  }

  const newDate = new Date();

  if (new Date(findEvent.rows[0].date) < newDate) {
    return;
  }

  if (findEvent.rows[0].available_seats < Number(tickets_booked)) {
    // 400 Bad Request
    return;
  }

  const total_price = findEvent.rows[0].price * Number(tickets_booked);
  // console.log(total_price);
  const decrement = findEvent.rows[0].available_seats - Number(tickets_booked);

  console.log(decrement)
  // console.log(event_id, user.id, tickets_booked, total_price);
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
  // const bookings= await pool.query(`
  //     SELECT * from bookings WHERE attendee_id=$1 ORDER BY created_at DESC

  //     `,[user.id])

  //  const events= await pool.query(
  //     `SELECT * from events WHERE id=$1`,[bookings.rows[0].event_id]
  //  )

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
console.log(user)

const booking= await pool.query(
  `SELECT * FROM bookings WHERE id=$1`,[id]
)

console.log(booking)
if(booking.rowCount===0){
  throw new Error(" 405Not Found.")
}

if(booking.rows[0].attendee_id !==userId ){
  throw new Error(" 406 Not Found.")
}

if(booking.rows[0].status=="cancelled"){
  throw new Error(" 407 Not Found.")
}
// If the event date has already passed, return 400 Bad Request (a booking cannot be cancelled after the event has started).

const event= await pool.query(
  `SELECT * from events WHERE id=$1`,[booking.rows[0].event_id]
)

const todaydate=new Date()


if(event.rows[0].date<= todaydate){

  throw new Error("passed event hoye gece cancelled kora jabe na")
}

// console.log(booking)



const totalSeats=Number(event.rows[0].total_seats)
const availableSeats=Number(event.rows[0].available_seats)+Number(booking.rows[0].tickets_booked)
console.log(totalSeats,availableSeats)

if(totalSeats <= availableSeats){
  

  throw new Error(" not update because available seats greater than total_seats")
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
