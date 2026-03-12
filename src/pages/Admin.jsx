import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Admin(){

const navigate = useNavigate();

const [seats,setSeats] = useState([]);
const [bookings,setBookings] = useState([]);

// NEW DATE FILTER STATE
const [selectedDate,setSelectedDate] = useState("");

useEffect(()=>{

const seatData = JSON.parse(localStorage.getItem("seats")) || [];
const bookingData = JSON.parse(localStorage.getItem("bookings")) || [];

setSeats(seatData);
setBookings(bookingData);

},[]);

const cancelBooking = (seatId,index)=>{

const updatedBookings = [...bookings];
updatedBookings.splice(index,1);

setBookings(updatedBookings);

localStorage.setItem("bookings",JSON.stringify(updatedBookings));

const updatedSeats = seats.map((seat)=>{

  if(seat.id === seatId){
    return {...seat,booked:false};
  }

  return seat;

});

setSeats(updatedSeats);

localStorage.setItem("seats",JSON.stringify(updatedSeats));

alert("Booking Cancelled by Admin");

};

const totalSeats = seats.length;
const bookedSeats = seats.filter(seat => seat.booked).length;
const availableSeats = totalSeats - bookedSeats;


// FILTER BOOKINGS BY DATE
const filteredBookings = selectedDate
  ? bookings.filter(b => b.date === selectedDate)
  : bookings;

return(

<div style={{
  background:"black",
  color:"white",
  minHeight:"100vh",
  padding:"30px"
}}>

  <div
    style={{fontSize:"28px",cursor:"pointer"}}
    onClick={()=>navigate("/")}
  >
    ←
  </div>

  <h1 style={{textAlign:"center"}}>Admin Dashboard</h1>

  {/* DATE FILTER */}

  <div style={{textAlign:"center",marginTop:"20px"}}>
    <label>Select Date: </label>
    <input
      type="date"
      value={selectedDate}
      onChange={(e)=>setSelectedDate(e.target.value)}
    />
  </div>


  {/* Seat Summary */}

  <div style={{
    display:"flex",
    justifyContent:"space-around",
    marginTop:"30px"
  }}>

    <div>
      <h3>Total Seats</h3>
      <p>{totalSeats}</p>
    </div>

    <div>
      <h3>Booked Seats</h3>
      <p>{bookedSeats}</p>
    </div>

    <div>
      <h3>Available Seats</h3>
      <p>{availableSeats}</p>
    </div>

  </div>


  {/* Booking Table */}

  <h2 style={{textAlign:"center",marginTop:"40px"}}>All Bookings</h2>

  {filteredBookings.length === 0 ? (

    <p style={{textAlign:"center"}}>No bookings for this date</p>

  ) : (

    <table
      border="1"
      style={{
        margin:"30px auto",
        borderCollapse:"collapse",
        color:"white"
      }}
    >

      <thead>

        <tr>
          <th style={{padding:"10px"}}>Seat</th>
          <th style={{padding:"10px"}}>Name</th>
          <th style={{padding:"10px"}}>Student ID</th>
          <th style={{padding:"10px"}}>Date</th>
          <th style={{padding:"10px"}}>Start</th>
          <th style={{padding:"10px"}}>End</th>
          <th style={{padding:"10px"}}>Action</th>
        </tr>

      </thead>

      <tbody>

        {filteredBookings.map((booking,index)=>(

          <tr key={index}>

            <td style={{padding:"10px"}}>{booking.seat}</td>
            <td style={{padding:"10px"}}>{booking.name}</td>
            <td style={{padding:"10px"}}>{booking.studentId}</td>
            <td style={{padding:"10px"}}>{booking.date}</td>
            <td style={{padding:"10px"}}>{booking.startTime}</td>
            <td style={{padding:"10px"}}>{booking.endTime}</td>

            <td style={{padding:"10px"}}>

              <button
                onClick={()=>cancelBooking(booking.seat,index)}
                style={{cursor:"pointer"}}
              >
                Cancel
              </button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  )}

</div>

)

}

export default Admin;