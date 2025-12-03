import './App.css';
import User from "./getuser/user.jsx"
import Adduser from "./adduser/Adduser.jsx"
import Update from "./updateuser/update.jsx";

import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
function App() {
  return (
    <div className="App">
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<User />} />
          <Route path="/add" element={<Adduser />} />
           <Route path="/update/:id" element={<Update />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;