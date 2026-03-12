import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BookSeat from "./pages/BookSeat";
import MyBooking from "./pages/MyBooking";
import Admin from "./pages/Admin";
function App() {
return ( <BrowserRouter>


  <Routes>

    <Route path="/" element={<Home />} />
    <Route path="/book" element={<BookSeat />} />
    <Route path="/mybooking" element={<MyBooking />} />
    <Route path="/admin" element={<Admin />} />

  </Routes>

</BrowserRouter>


);
}

export default App;
