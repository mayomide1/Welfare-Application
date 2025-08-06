import React from 'react'
import Leftside from './Leftside'
import '../css/Identity.css'
import { Link } from 'react-router-dom';

function Identity(){
  return (
    <>
    <div className='identity'>
    <Leftside />
    <div className='right'>
        <div className='content'>
        <span>IDENTITY</span>
        <p>Login to your cooperative account</p>
        <input className="email" type='email' placeholder='Email or phone number or  member id'></input>
        <input className="password" type='password' placeholder='Enter passsword'></input>
        <Link to="/dashboard"><button>Login</button></Link>
        <div className='options'>  
        <div className='remember'>
        <input type='checkbox'/>
        <p>Remember me</p>
        </div>
       <Link to="/forgotpassword"><a>Forgot Password?</a></Link>
        </div>
        </div>
    </div>
    </div>
    </>
  )
}

export default Identity