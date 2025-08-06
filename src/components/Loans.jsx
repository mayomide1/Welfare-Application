import { useState, useEffect } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import "../css/Loan.css";

import { FaMoneyBillWave } from 'react-icons/fa';
import { BiSolidCoinStack } from "react-icons/bi";
import { FaMoneyBills } from "react-icons/fa6";
import { MdFilterList } from "react-icons/md";
import { IoClose } from "react-icons/io5";

const Loans = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);


const [isRepayModalOpen, setIsRepayModalOpen] = useState(false);
  const handleOpenRepayModal = () => setIsRepayModalOpen(true);
  const handleCloseRepayModal = () => setIsRepayModalOpen(false);
  
const [tableData, setTableData] = useState([]);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const handleOpenFilter = () => setIsFilterOpen(true);
  const handleCloseFilter = () => setIsFilterOpen(false);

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
    memberId: '',
    description: '',
    amount: '',
    deductionSource: '',
    repayment: ''
  });

  const handlePreview = () => {
  const isRepayment = formData.description === 'Loan Repayment';

  const isEmpty =
    !formData.memberId.trim() ||
    !formData.amount.trim() ||
    !formData.description.trim() ||
    (isRepayment && !formData.deductionSource.trim());

  if (isEmpty) {
    alert('Please fill in all required fields before preview.');
    return;
  }

  let status = '';
  const amount = parseFloat(formData.amount);

    if (amount >= 1000) {
    status = "success";
  } else if (amount >= 500) {
    status = "pending";
  } else {
    status = "declined";
  }

  const newData = {
    date: new Date().toLocaleDateString(),
    description: formData.description,
    amount,
    status
  };

  const updatedTableData = [...tableData, newData];
  setTableData(updatedTableData);
  localStorage.setItem('loanTransactions', JSON.stringify(updatedTableData));

  setFormData({
    memberId: '',
    amount: '',
    description: '',
    repayment: '',
    deductionSource: ''
  });

  handleCloseModal();
  handleCloseRepayModal();
};

  useEffect(() => {
    const savedData = localStorage.getItem('loanTransactions');
    if (savedData) {
      setTableData(JSON.parse(savedData));
    }
  }, []);

  const totalLoan = tableData
    .filter(txn => txn.description === "Loan Disbursement")
    .reduce((sum, txn) => sum + txn.amount, 0);

  const totalRepayment = tableData
    .filter(txn => txn.description === "Loan Repayment")
    .reduce((sum, txn) => sum + txn.amount, 0);

  const remainingBalance = Math.max(totalRepayment - totalLoan);

const [showAll, setShowAll] = useState(false);

  return (
    <>
      <div className='loan'>
        <Sidebar />
        <div className='loan-content'>
          <Header />
          <div className='loan-main'>
            <h2>Loan</h2>
            <div className='cards'>
              <Loancards
                icon={<FaMoneyBillWave />}
                amount={totalLoan}
                text="Total Loan Gotten"
                color="#06B496"
              />
              <Loancards
                icon={<BiSolidCoinStack />}
                amount={totalRepayment}
                text="Total Amount Paid"
                color="#092C4C"
              />
              <Loancards
                icon={<FaMoneyBills />}
                amount={remainingBalance}
                text="Balance"
                color="#C31A20"
              />
            </div>

            <div className='loan-transactions'>
              <div className='top'>
                <h2>History</h2>
                <div className='request'>
                  <button onClick={handleOpenModal}>
                    Request
                  </button>

                    <button onClick={handleOpenRepayModal}>
                    Repay
                  </button>
                  <div className='icon' onClick={handleOpenFilter}>
                    <MdFilterList />
                  </div>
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
                {(showAll ? tableData : tableData.slice(0, 7)).map((item, index) => (
                <tr key={index}>
                <td>{item.date}</td>
                <td>{item.description}</td>
                <td>
                NGN {item.amount.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                </td>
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
            <div className='close-icon'>
              <IoClose size={30} onClick={handleCloseModal} />
            </div>
            <h3>Request Loan</h3>
            <form>
              <label>Member Id
                <input
                  placeholder='0123456789'
                  type='text'
                  value={formData.memberId}
                  onChange={e => setFormData({ ...formData, memberId: e.target.value })}
                />
              </label>
              <label>Amount
                <input
                  placeholder='Enter Amount'
                  type='number'
                  value={formData.amount}
                  onChange={e => setFormData({ ...formData, amount: e.target.value })}
                />
              </label>
              <label>Loan Type
                <select
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                >
                  <option value="">Select</option>
                  <option value="Loan Disbursement">Get Loan</option>
                </select>
              </label>
              <label>Repayment (In Months)
                <input
                  type='number'
                  value={formData.repayment}
                  onChange={e => setFormData({ ...formData, repayment: e.target.value })}
                    disabled={formData.description === "Loan Repayment"} // 👈 disable if repaying
                    placeholder={formData.description === "Loan Repayment" ? "Not needed for repayment" : "Enter repayment period"}
                />
              </label>
            </form>
            <button onClick={handlePreview} className='save-btn'>Preview</button>
          </div>
        </div>
      )}

      {isRepayModalOpen && (
        <div className='modal-overlay'>
          <div className='modal-content'>
            <div className='close-icon'>
              <IoClose size={30} onClick={handleCloseRepayModal} />
            </div>
            <h3>Request Loan</h3>
            <form>
              <label>Member Id
                <input
                  placeholder='0123456789'
                  type='text'
                  value={formData.memberId}
                  onChange={e => setFormData({ ...formData, memberId: e.target.value })}
                />
              </label>
              <label>Amount
                <input
                  placeholder='Enter Amount'
                  type='number'
                  value={formData.amount}
                  onChange={e => setFormData({ ...formData, amount: e.target.value })}
                />
              </label>
              <label>Loan Type
                <select
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                >
                  <option value="">Select</option>
                  <option value="Loan Repayment">Repay Loan</option>
                </select>
              </label>
              <label>Deduction Source
                <select
                onChange={e => setFormData({ ...formData, deductionSource: e.target.value })}
                >
                    <option>Select</option>
                    <option>Wallet</option>
                    <option>Savings</option>
                </select>
              </label>
            </form>
            <button onClick={handlePreview} className='save-btn'>Repay</button>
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
  );
};

function Loancards({ icon, amount, text, color }) {
  return (
    <div className='card'>
      <div className='icon' style={{ background: color }}>{icon}</div>
      <p style={{ color: color }}>NGN {amount.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</p>
      <p style={{ color: color }}>{text}</p>
    </div>
  );
}

export default Loans;
