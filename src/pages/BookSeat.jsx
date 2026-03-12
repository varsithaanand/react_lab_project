import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function BookSeat(){

const navigate = useNavigate();

const [seats,setSeats] = useState([]);
const [selectedSeat,setSelectedSeat] = useState(null);

const [name,setName] = useState("");
const [studentId,setStudentId] = useState("");
const [startTime,setStartTime] = useState("");
const [endTime,setEndTime] = useState("");

// NEW STATE FOR DATE
const [date,setDate] = useState("");

useEffect(()=>{

const storedSeats = JSON.parse(localStorage.getItem("seats"));

if(storedSeats){
  setSeats(storedSeats);
}else{

  const initialSeats = [];

  for(let i=1;i<=15;i++){
  initialSeats.push({id:i,booked:false});
}

  setSeats(initialSeats);
  localStorage.setItem("seats",JSON.stringify(initialSeats));
}

},[]);

const selectSeat = (seat)=>{

if(seat.booked){
  alert("Seat already booked");
  return;
}

setSelectedSeat(seat.id);

};

const bookSeat = ()=>{

// ADDED DATE VALIDATION
if(!selectedSeat || !name || !studentId || !startTime || !endTime || !date){
  alert("Fill all fields");
  return;
}

const updatedSeats = seats.map((seat)=>{

  if(seat.id === selectedSeat){
    return {...seat,booked:true};
  }

  return seat;

});

setSeats(updatedSeats);

localStorage.setItem("seats",JSON.stringify(updatedSeats));

const bookingDetails = {
  seat:selectedSeat,
  name:name,
  studentId:studentId,
  date:date,   // ADDED DATE
  startTime:startTime,
  endTime:endTime
};

const existingBookings = JSON.parse(localStorage.getItem("bookings")) || [];

existingBookings.push(bookingDetails);

localStorage.setItem("bookings",JSON.stringify(existingBookings));

alert("Seat Booked Successfully");

setSelectedSeat(null);
setName("");
setStudentId("");
setStartTime("");
setEndTime("");
setDate(""); // RESET DATE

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

  <h1 style={{textAlign:"center"}}>Book Library Seat</h1>

  {/* Seat Grid */}

  <div style={{
    display:"grid",
    gridTemplateColumns:"repeat(5,1fr)",
    gap:"10px",
    maxWidth:"400px",
    margin:"30px auto"
  }}>

    {seats.map((seat)=>(
      <div
        key={seat.id}
        onClick={()=>selectSeat(seat)}
        style={{
          padding:"15px",
          textAlign:"center",
          border:"1px solid white",
          cursor:"pointer",
          background: seat.booked ? "red" : (selectedSeat===seat.id ? "yellow" : "green"),
          color:"black"
        }}
      >
        {seat.id}
      </div>
    ))}

  </div>

  {/* Booking Form */}

  <div style={{
    maxWidth:"400px",
    margin:"auto",
    display:"flex",
    flexDirection:"column",
    gap:"10px"
  }}>

    <input
      placeholder="Name"
      value={name}
      onChange={(e)=>setName(e.target.value)}
    />

    <input
      placeholder="Student ID"
      value={studentId}
      onChange={(e)=>setStudentId(e.target.value)}
    />

   

    <input
      type="date"
      value={date}
      onChange={(e)=>setDate(e.target.value)}
      min={new Date().toISOString().split("T")[0]}
    />

    <input
      type="time"
      value={startTime}
      onChange={(e)=>setStartTime(e.target.value)}
    />

    <input
      type="time"
      value={endTime}
      onChange={(e)=>setEndTime(e.target.value)}
    />

    <button
      onClick={bookSeat}
      style={{
        padding:"10px",
        cursor:"pointer"
      }}
    >
      Book Seat
    </button>

  </div>

</div>

)

}

export default BookSeat;