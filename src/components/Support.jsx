import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import "../css/Support.css"

const Support = () => {

  return (
    <>
    <div className='support'>
        <Sidebar/>
    <div className='support-content'>
        <Header/>
    <div className='support-main'>
        <div className='support-modal'>
            <h2>Support</h2>
            <label>Subject</label>
            <input type='text'/>
            <label>Message</label>
            <textarea></textarea>
            <button>Send Message</button>
        </div>
    </div>
    </div>
    </div>
    </>
  )
}

export default Support