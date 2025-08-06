import React from 'react'
import {useState, useEffect} from 'react'
import '../css/Wallet.css'
import Sidebar from './Sidebar'
import Header from './Header'

import { FaMoneyBillWave } from 'react-icons/fa';
import { TbUpload } from "react-icons/tb";
import { RxDownload } from "react-icons/rx";
import { MdFilterList } from "react-icons/md";
import { IoIosAdd } from "react-icons/io";
import { IoClose } from "react-icons/io5";

const Wallet = () => {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const handleOpenFilter = () => setIsFilterOpen(true);
  const handleCloseFilter = () => setIsFilterOpen(false);

  const [tableData, setTableData] = useState([]);

  const [selectedFilter, setSelectedFilter] = useState('');

  const handleFilter = () => {
    let sortedData = [...tableData];

    if (selectedFilter === 'date') {
      sortedData.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (selectedFilter === 'amount') {
      sortedData.sort((a, b) => a.amount - b.amount);
    } else if (selectedFilter === 'alphabet') {
      sortedData.sort((a, b) => a.description.localeCompare(b.description));
    }

    setTableData(sortedData);
    handleCloseFilter();
  };

const [formData, setFormData] = useState({
  amount: '',
  paymentMethod: '', 
  description: 'Wallet Load'
});

const LoadWallet = () => {
  const amount = parseFloat(formData.amount);
  let status = '';

  if (amount >= 1000) {
    status = "success";
  } else if (amount >= 500) {
    status = "pending";
  } else {
    status = "declined";
  }

  const newData = {
    date: new Date().toLocaleDateString(),
    description: formData.description || "Wallet Load",
    amount,
    status,
    type: "credit" // 👈 Explicitly set type to credit when loading wallet
  };

  const updatedTableData = [...tableData, newData];
  setTableData(updatedTableData);
  localStorage.setItem('walletTransactions', JSON.stringify(updatedTableData));

  setFormData({
    amount: '',
    type: '',
    description: 'Wallet Load'
  });

  handleCloseModal();
};

  useEffect(() => {
    const savedData = localStorage.getItem('walletTransactions');
    if (savedData) {
      setTableData(JSON.parse(savedData));
    }
  }, []);

const [totalCredit, setTotalCredit] = useState(0);
const [totalDebit, setTotalDebit] = useState(0);
const [totalBalance, setTotalBalance] = useState(0);

useEffect(() => {
  const credit = tableData
    .filter(item => item.description === "Wallet Load" && item.status === "success")
    .reduce((sum, item) => sum + item.amount, 0);

  const debit = tableData
    .filter(item => item.description !== "Wallet Load" && item.status === "success")
    .reduce((sum, item) => sum + item.amount, 0);

  setTotalCredit(credit);
  setTotalDebit(debit);
  setTotalBalance(credit - debit);
}, [tableData]);


  return (
    <>
<div className='wallet'>
    <Sidebar/>
<div className='wallet-content'>
    <Header />
<div className='wallet-main'>
    <h2>Wallet</h2>
<div className='cards'>
<Walletcards
  icon={<FaMoneyBillWave />}
  amount={totalBalance}
  text="Total Balance"
  color="#3C30D7"
/>
<Walletcards
  icon={<RxDownload />}
  amount={totalCredit}
  text="Total Credit"
  color="#06B496"
/>
<Walletcards
  icon={<TbUpload />}
  amount={totalDebit}
  text="Total Debit"
  color="#C31A20"
/>

</div>

<div className='wallet-transactions'>
<div className='top'>
    <h2>History</h2>
<div className='request'>
    <button onClick={handleOpenModal}><IoIosAdd size={30}/>Load Wallet</button>
<div className='icon' onClick={handleOpenFilter}><MdFilterList /></div>
</div>
</div>
<div className='body'>
    <table>
    <thead>
        <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Status</th>
        </tr>
    </thead>
    <tbody>
        {tableData.map((item, index) => (
        <tr key={index}>
      <td>{item.date}</td>
      <td>{item.description}</td>
      <td>Credit</td>
      <td>₦ {item.amount.toLocaleString()}</td>
      <td>
        <span className={`status ${item.status}`}>{item.status}</span>
    </td>
    </tr>
  ))}
</tbody>
    </table>
</div>
</div>
</div>
</div>
</div>

{isModalOpen && (
    <div className='modal-overlay'>
        <div className='modal-content'>
            <div className='close-icon'>
              <IoClose size={30} onClick={handleCloseModal} />
            </div>
            <h3>Load Wallet</h3>
            <form>
              <label>Amount
                <input
                  type='text'
                  value={formData.amount}
                  onChange={e => setFormData({ ...formData, amount: e.target.value })}
                />
              </label>
              <div className='payment-options'>
             <div className="radio">
                <input
                type="radio"
                id="debit"
                name="payment"
                value="debit"
                checked={formData.paymentMethod === 'debit'}
                onChange={e => setFormData({ ...formData, paymentMethod: e.target.value })}

                />
                <label htmlFor="debit">Pay with Debit Card</label>
            </div>

            <div className="radio">
                <input
                type="radio"
                id="credit"
                name="payment"
                value="credit"
                checked={formData.paymentMethod === 'credit'}
                onChange={e => setFormData({ ...formData, paymentMethod: e.target.value })}

                />
                <label htmlFor="credit">Pay with Credit Card</label>
            </div>

              </div>
            </form>
            <button onClick={LoadWallet} className='save-btn'>Load Wallet</button>
          </div>
        </div>
      )}

{isFilterOpen && (
        <div className='modal-overlay'>
          <div className='filter-modal-content'>
            <div className='close-icon'>
              <IoClose size={30} onClick={handleCloseFilter} />
            </div>
            <h3>Search By</h3>

            <div className="radio-option">
              <input
                type="radio"
                id="date"
                name="filter"
                value="date"
                checked={selectedFilter === "date"}
                onChange={(e) => setSelectedFilter(e.target.value)}
              />
              <label htmlFor="date">Date</label>
            </div>

            <div className="radio-option">
              <input
                type="radio"
                id="amount"
                name="filter"
                value="amount"
                checked={selectedFilter === "amount"}
                onChange={(e) => setSelectedFilter(e.target.value)}
              />
              <label htmlFor="amount">Amount</label>
            </div>

            <div className="radio-option">
              <input
                type="radio"
                id="alphabet"
                name="filter"
                value="alphabet"
                checked={selectedFilter === "alphabet"}
                onChange={(e) => setSelectedFilter(e.target.value)}
              />
              <label htmlFor="alphabet">Alphabetical Order</label>
            </div>

            <button className='filter-btn' onClick={handleFilter}>Filter</button>
          </div>
        </div>
      )}
    </>
  )
}

function Walletcards({ icon, amount, text, color }) {
  return (
    <div className='card'>
      <div className='icon' style={{ background: color }}>{icon}</div>
      <p style={{ color: color }}>NGN {amount.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</p>
      <p style={{ color: color }}>{text}</p>
    </div>
  );
}

export default Wallet