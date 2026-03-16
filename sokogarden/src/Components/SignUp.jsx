import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import axios from 'axios'

const SignUp = () => {

    // initialise your hooks

    const[username,setUsername]=useState()
    const[email,setEmail]=useState()
    const[phone,setPhone]=useState()
    const[password,setPassword]=useState()

    // initialise other hooks for loading,success and error

    const[loading,setLoading]=useState()
    const[success,setSuccess]=useState()
    const[error,setError]=useState()


    //function that will send our data to the database

    const submit=async(e)=>{

      //to prevent page from reloading all the time e.preventDefault()



      e.preventDefault()
      setLoading("Please wait....")


      //sending data to the database


      try {




      const data=new FormData()

      data.append("username",username)
      data.append("email",email)
      data.append("phone",phone)
      data.append("password",password)

      //call our api

      const response=await axios.post("https://isaacndirangu.alwaysdata.net/api/signup",data)
      


      setLoading("")
      setSuccess(response.data.message)

      setEmail("")
      setUsername("")
      setPhone("")
      setPassword("")
      


        
      } catch (error) {

        setLoading("")
        setError(error.message)
        
      }







    }





  return (
    <div className='row justify-content-center mt-3'>
      
      <div className='card shadow col-md-6 '>
        
        
        <h1>Sign Up</h1>

      <form action="" onSubmit={submit}>
      {/* {username} */}
        <p className='text-dark'>{loading}</p>
        <p className='text-success'>{success}</p>
        <p className='text-danger'>{error}</p>





        <input type="text" placeholder='Enter your username'className='form-control'required value={username} onChange={(e)=>setUsername(e.target.value)}/>
        <br />
        <br />


      {/* {email} */}
        <input type="email"placeholder='Enter your Email'className='form-control'required value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <br /><br />


      {/* {phone} */}
        <input type="tel" placeholder='Enter your Phone 'className='form-control'required value={phone} onChange={(e)=>setPhone(e.target.value)}/>

        <br /><br />


      {/* {password} */}
        <input type="password"placeholder='Enter Your Password'className='form-control'required value={password} onChange={(e)=>setPassword(e.target.value)}/>
        <br /><br />

        <input type="Submit" value="Sign Up" className='w-100  form-control text-dark bg-info mb-3'/>
      


       <b> <p >Already have an Account?<Link to="/SignIn">Sign In</Link></p></b>

        </form>





      </div>




    </div>
  )
}

export default SignUp