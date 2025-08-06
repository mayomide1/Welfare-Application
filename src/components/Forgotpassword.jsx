import React from 'react'
import '../css/Forgotpassword.css'
import Leftside from './Leftside'
function Forgotpassword(){
  return (
    <>
    <div className='forgot-password'>
    <Leftside />
    <div className='right'>
        <div className='content'>
        <span>FORGOT PASSWORD</span>
        <p>Please enter the six digit code sent to your mail to proceed to your dashboard</p>
        <div className='inputs'>
        <input type='text'></input>
        <input type='text'></input>
        <input type='text'></input>
        <input type='text'></input>
        <input type='text'></input>
        <input type='text'></input>
        </div>
        <button>Verify</button>
        <p>Didn't get a code? <a href='#'>Resend Code</a></p>
        </div>
    </div>
    </div>
    </>
  )
}

export default Forgotpassword