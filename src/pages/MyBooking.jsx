import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyBooking(){

const navigate = useNavigate();

const [bookings,setBookings] = useState([]);

useEffect(()=>{

const data = JSON.parse(localStorage.getItem("bookings")) || [];
setBookings(data);

},[]);

const cancelBooking = (seatId,index)=>{

const updatedBookings = [...bookings];
updatedBookings.splice(index,1);

setBookings(updatedBookings);

localStorage.setItem("bookings",JSON.stringify(updatedBookings));

const seats = JSON.parse(localStorage.getItem("seats")) || [];

const updatedSeats = seats.map((seat)=>{

  if(seat.id === seatId){
    return {...seat,booked:false};
  }

  return seat;

});

localStorage.setItem("seats",JSON.stringify(updatedSeats));

alert("Booking Cancelled");

};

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

  <h1 style={{textAlign:"center"}}>My Bookings</h1>

  {bookings.length === 0 ? (

    <h3 style={{textAlign:"center",marginTop:"40px"}}>
      No bookings found
    </h3>

  ) : (

    bookings.map((booking,index)=>(

      <div
        key={index}
        style={{
          maxWidth:"400px",
          margin:"20px auto",
          padding:"20px",
          border:"1px solid white",
          borderRadius:"10px"
        }}
      >

        <p><b>Seat Number:</b> {booking.seat}</p>
        <p><b>Name:</b> {booking.name}</p>
        <p><b>Student ID:</b> {booking.studentId}</p>

        {/* NEW DATE DISPLAY */}
        <p><b>Date:</b> {booking.date}</p>

        <p><b>Start Time:</b> {booking.startTime}</p>
        <p><b>End Time:</b> {booking.endTime}</p>

        <button
          onClick={()=>cancelBooking(booking.seat,index)}
          style={{
            marginTop:"10px",
            padding:"8px 15px",
            cursor:"pointer"
          }}
        >
          Cancel Booking
        </button>

      </div>

    ))

  )}

</div>

)

}

export default MyBooking;