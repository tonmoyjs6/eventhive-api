import { log } from "console";
import { pool } from "../../config/db";

const createBookingToDb = async (payload: any, user: any) => {
  const { event_id, tickets_booked } = payload;

  // 1stFind the event by event_id. If not found, return 404 Not Found.

  const findEvent = await pool.query(
    `
        SELECT * FROM events WHERE id=$1
        
        `,
    [event_id],
  );

  if (findEvent.rowCount === 0) {
    return;
  }

  if (findEvent.rows[0].organizer_id === user.id) {
    // clg

    return;
  }

  const newDate = new Date();

  if (new Date(findEvent.rows[0].date) < newDate) {
    return;
  }

  if (findEvent.rows[0].available_seats <= Number(tickets_booked)) {
    // 400 Bad Request
    return;
  }

  const total_price = findEvent.rows[0].price * Number(tickets_booked);
  console.log(total_price);
  const decrement = findEvent.rows[0].available_seats - Number(tickets_booked);
  //   console.log(findEvent)
  //   event_id INT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  //         attendee_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  //         tickets_booked INT NOT NULL CHECK(tickets_booked>0),
  //         total_price NUMERIC(10,2) NOT NULL CHECK(total_price>=0),
  //         status VARCHAR(20) NOT NULL DEFAULT 'confirmed',
  //         created_at TIMESTAMP DEFAULT NOW(),
  //         updated_at TIMESTAMP DEFAULT NOW()
  console.log(event_id, user.id, tickets_booked, total_price);
  const result = await pool.query(
    `INSERT INTO bookings(event_id,attendee_id,tickets_booked,total_price)

    VALUES($1,$2,$3,$4) RETURNING *
    
    
    
    `,
    [event_id, user.id, tickets_booked, total_price],
  );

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
};
export const bookingService = {
  createBookingToDb,
  getUserBookings,
};
