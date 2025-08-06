import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../css/Sidebar.css';
import { BiSolidCoinStack, BiSupport } from "react-icons/bi";
import { IoMdHome } from "react-icons/io";
import { RxDownload } from "react-icons/rx";
import { FaMoneyBillWave } from 'react-icons/fa';
import { IoCartOutline, IoGiftSharp, IoWalletOutline } from "react-icons/io5";

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { to: '/dashboard', icon: <IoMdHome size={24} />, label: 'Dashboard' },
    { to: '/saving', icon: <BiSolidCoinStack size={24} />, label: 'Savings' },
    { to: '/wallet', icon: <IoWalletOutline size={24} />, label: 'Wallet Transaction' },
    { to: '/loan', icon: <FaMoneyBillWave size={24} />, label: 'Loan' },
    { to: '/product', icon: <IoCartOutline size={24} />, label: 'Products' },
    { to: '/sales', icon: <IoGiftSharp size={24} />, label: 'Credit Sales' },
    { to: '/withdrawal', icon: <RxDownload size={24} />, label: 'Withdrawal' },
    { to: '/support', icon: <BiSupport size={24} />, label: 'Support' },
  ];

  return (
    <div className='sidebar'>
      {/* <img src='#' alt='logo' /> */}
      {links.map((link) => (
        <Link
          to={link.to}
          key={link.to}
          className={`link ${location.pathname === link.to ? 'active' : ''}`}
        >
          <button>
            {link.icon}
            {link.label}
          </button>
        </Link>
      ))}
    </div>
  );
};

export default Sidebar;
