import React from 'react'
import '../css/Header.css'
import { FaSearch } from "react-icons/fa";
import { IoIosNotifications } from "react-icons/io";

const Header = () => {
  return (
    <>
        <div className='top'>
        <div className='search-icon'><FaSearch size={18}/></div>
        <div className='notification'><IoIosNotifications size={18} /></div>
        <div className='user'>
        {/* <img src="" alt="image" /> */}
        <div className='user-info'>
        <p>Odeleye Convenant</p>
        <span> Member</span>
        </div>
        </div>
        </div>
    </>
  )
}

export default Header