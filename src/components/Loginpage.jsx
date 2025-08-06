import React from 'react'
import { Link } from 'react-router-dom';
import Leftside from './Leftside'
import '../css/Loginpage.css'

function Loginpage(){
  return (
    <>
    <div className='loginpage'>
    <Leftside />
    <div className='right'>
        <span>LOGIN</span>
        <Link to="/identity" className='link'><button className='member'>Member</button></Link>
        <Link to="/identity" className='link'><button className='admin'>Admin</button></Link>
    </div>
    </div>
    </>
  )
}

export default Loginpage
