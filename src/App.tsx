import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Navber from "./component/Navber";
import Studentloginpage from "./pages/Studentloginpage";
import StudentRegister from "./pages/StudentRegister";
export default function App() {
  return (
    <div> 
      <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/Register" element={<Register/>} />
      <Route path="/Login" element={<Login/>} />
      <Route path="/Navber" element={<Navber/>} />
      <Route path="/stlogin" element={<Studentloginpage/>} />
      <Route path="/stregister" element={<StudentRegister/>} />
      </Routes>
       
    </div>
  )
}

