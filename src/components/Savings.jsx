import {useState, useEffect} from 'react'
import '../css/Saving.css'
import Sidebar from './Sidebar'
import Header from './Header'

import { BsBank2 } from "react-icons/bs";
import { BiTrendingUp } from "react-icons/bi";
import { IoIosAdd } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { MdFilterList } from "react-icons/md";

const Savings = () => {
const now = new Date();
const year = now.getFullYear();

const [isModalOpen, setIsModalOpen] = useState(false);
const handleOpenModal = () => setIsModalOpen(true);
const handleCloseModal = () => setIsModalOpen(false);

const [isFilterOpen, setIsFilterOpen] = useState(false);
const handleOpenFilter = () => setIsFilterOpen(true);
const handleCloseFilter= () => setIsFilterOpen(false);

const [formData, setFormData] = useState({
  memberId: '',
  savingType: '',
  amount: '',
  date: '',
  narration: '',
  deductionSource: ''
});

const [tableData, setTableData] = useState([])

const handleSave = () => {
  const isEmpty = Object.values(formData).some(value => value === '' || value === 'Select');

  if (isEmpty) {
    alert('Please fill in all fields before saving.');
    return;
  }

  let status = "";
  const amount = parseFloat(formData.amount);

  if (amount >= 1000) {
    status = "success";
  } else if (amount >= 500) {
    status = "pending";
  } else {
    status = "declined";
  }

  const newData = {
    date: formData.date,
    description: formData.narration,
    amount,
    status
  };

  const updatedTableData = [...tableData, newData];
  setTableData(updatedTableData);
  localStorage.setItem('savingsTransactions', JSON.stringify(updatedTableData));

  setFormData({
    memberId: '',
    savingType: '',
    amount: '',
    date: '',
    narration: '',
    deductionSource: ''
  });

  handleCloseModal();
};

useEffect(() => {
  const savedData = localStorage.getItem('savingsTransactions');
  if (savedData) {
    setTableData(JSON.parse(savedData));
  }
}, []);

const totalAmount = tableData
.filter(item => item.status === "success")
.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);

const [selectedFilter, setSelectedFilter] = useState('');

const handleFilter = () => {
  let sortedData = [...tableData];

  if (selectedFilter === 'date') {
    sortedData.sort((a, b) => new Date().toLocalDateString(a.date) - new Date(b.date));
  } else if (selectedFilter === 'amount') {
    sortedData.sort((a, b) => a.amount - b.amount);
  } else if (selectedFilter === 'alphabet') {
    sortedData.sort((a, b) => a.description.localeCompare(b.description));
  }

  setTableData(sortedData);
  handleCloseFilter(); 
};

const [showAll, setShowAll] = useState(false);

  return (
    <>
    <div className='saving'>
        <Sidebar/>
    <div className='saving-content'>
        <Header />
   <div className="saving-main">
        <h2>Savings</h2>

  <div className='cards'>
    <SavingCards 
      icon={<BsBank2 />} 
      amount={totalAmount.toLocaleString('en-NG', { minimumFractionDigits: 2 })} 
      color="#092C4C" 
      title="Total Savings"
    />

    <SavingCards 
      icon={<BiTrendingUp />} 
      amount={totalAmount.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
      color="#786EFF"
      title={`${year} Savings`}
    />
    </div>

    <div className='transactions'>
    <div className='top'>
        <h2>History</h2>
    <div className='add-money'>
        <button onClick={handleOpenModal}><IoIosAdd color='white' size={24}/>Add Money</button>
        <div className='icon' onClick={handleOpenFilter}><MdFilterList /></div>
    </div>
    </div>
    <div className='body'>
<table>
  <thead>
    <tr>
      <th>Date</th>
      <th>Description</th>
      <th>Amount</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    {tableData.map((item, index) => (
      <tr key={index}>
        <td>{new Date().toLocaleDateString()}</td>
        <td>{item.description}</td>
        <td>NGN {item.amount.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</td>
        <td>
            <span className={`status ${item.status.toLowerCase()}`}>
            {item.status}
             </span>
        </td>
      </tr>
    ))}
  </tbody>
</table>

    </div>
    </div>
    {tableData.length > 7 && (
    <div style={{ textAlign: 'center', marginTop: '10px' }}>
    <button onClick={() => setShowAll(!showAll)} className='view-more-btn'>
    {showAll ? 'View Less' : 'View More'}
    </button>
    </div>
    )}
    </div>
    </div>
    </div>

{isModalOpen && (
    <div className='modal-overlay'>
    <div className='modal-content'>
        <div className='close-icon'><IoClose size={30} onClick={handleCloseModal}/></div>
        <h3>Add To Savings</h3>
    <form>
    <label>Member Id
        <input 
        placeholder='0123456789'
         type='text' 
        value={formData.memberId} 
        onChange={e => setFormData({...formData, memberId: e.target.value})}
        />
    </label>
    <label>Saving Type
        <select 
        value={formData.savingType}
        onChange={e => setFormData({...formData, savingType: e.target.value})}>
        <option value="">select</option>
        <option value="personal">Personal</option>
        <option value="others">Others</option>
        </select>
    </label>
    <label>Amount
        <input
        placeholder='Enter Amount'
        type='number' 
        value={formData.amount} 
        onChange={e => setFormData({...formData, amount: e.target.value})}
        />
    </label>
        <label>Date
        <input 
        type='date' 
        value={formData.date} 
        onChange={e => setFormData({...formData, date: e.target.value})}
        />
    </label>
        <label >Description
        <input 
        placeholder='For....'
        type='text' 
        value={formData.narration} 
        onChange={e => setFormData({...formData, narration: e.target.value})}
        />
    </label>
    <label>Deduction Source
        <select 
        value={formData.deductionSource}
        onChange={e => setFormData({...formData, deductionSource: e.target.value})}>
        <option value="">Select</option>
        <option value="wallet">Wallet</option>
        <option value="loan">Loan</option>
        <option value="sales">Credit Sales</option>
        </select>
    </label>
    </form>
        <button onClick={handleSave} className='save-btn'>Save</button>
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

function SavingCards({ icon, amount, title, color }) {
  return (
    <div className='card'>
      <div className='icon' style={{ background: color }}>{icon}</div>
      <p style={{ color: color }}>NGN {amount}</p>
      <p style={{ color: color }}>{title}</p>
    </div>
  );
}

export default Savings