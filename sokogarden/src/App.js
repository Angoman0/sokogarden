import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter as Router , Routes, Route ,Link }   from 'react-router-dom';  
import SignUp from './Components/SignUp';
import GetProducts from './Components/GetProducts';
import AddProducts from './Components/AddProducts';
import SignIn from './Components/SignIn';
import Mpesa from './Components/Mpesa';


function App() {
  return (
    <Router>

    <div className="App">
      <header className="App-header">

      <h1 className='text-info'>Sokogarden-Buy and sell online</h1>

      </header>
      <br />

      <nav>
        <Link to="/addproducts" className='btn bg-dark text-white m-3'>Addproducts</Link>
        <Link to="/"className='btn bg-dark text-white m-3'>Getproducts</Link>
        <Link to="/signin"className='btn bg-dark text-white m-3' >SignIn</Link>
        <Link to="/signup"className='btn bg-dark text-white m-3' >signup</Link>
      
      </nav>

       <Routes>

      <Route path="/signup" element={<SignUp/>} />
      <Route path="/" element={<GetProducts/>} />
      <Route path="/addproducts" element={<AddProducts/>} />
      <Route path="/signin" element={<SignIn/>} />
      <Route path="/mpesa" element={<Mpesa/>} />

       </Routes>

    </div>
    
    
    </Router>
  );
}

export default App;
