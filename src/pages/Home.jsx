import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {

const navigate = useNavigate();

return ( 
<div className="home-container">


  {/* Navbar */}
  <nav className="navbar">

    {/* Logo */}
    <div className="logo">
      📚 LibrarySeat
    </div>

    {/* Navigation Buttons */}
    <div className="nav-buttons">

      <button onClick={() => navigate("/")}>
        Home
      </button>

      <button onClick={() => navigate("/book")}>
        Book Seat
      </button>

      <button onClick={() => navigate("/mybooking")}>
        My Booking
      </button>

      <button onClick={() => navigate("/admin")}>
        Admin
      </button>

    </div>

  </nav>

  {/* Center Content */}
  

</div>


);
}

export default Home;
