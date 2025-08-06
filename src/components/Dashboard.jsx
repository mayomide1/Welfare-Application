import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { IoIosAdd } from 'react-icons/io';
import { IoWalletOutline, IoGiftSharp } from 'react-icons/io5';
import { BiSolidCoinStack } from 'react-icons/bi';
import { FaArrowUp, FaArrowDown, FaMoneyBillWave } from 'react-icons/fa';
import '../css/Dashboard.css';

const Dashboard = () => {
  const [savingsData, setSavingsData] = useState([]);
  
  useEffect(() => {
    const saved = localStorage.getItem('savingsTransactions');
    if (saved) {
      setSavingsData(JSON.parse(saved));
    }
  }, []);

    const totalSavings = savingsData
    .filter(item => item.status === 'success')
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const [loanTransactions, setLoanTransactions] = useState([]);
  const [loanBalance, setLoanBalance] = useState(0); 

useEffect(() => {
  const savedLoanData = localStorage.getItem('loanTransactions');
  if (savedLoanData) {
    const parsed = JSON.parse(savedLoanData);
    setLoanTransactions(parsed);

    const totalLoan = parsed
      .filter(txn => txn.description === "Loan Disbursement")
      .reduce((sum, txn) => sum + Number(txn.amount), 0);

    const totalRepayment = parsed
      .filter(txn => txn.description === "Loan Repayment")
      .reduce((sum, txn) => sum + Number(txn.amount), 0);

    const balance = totalRepayment - totalLoan;

    setLoanBalance(balance);
  }
}, []);


  return (
    <div className="dashboard">
      <Sidebar />
      <div className="dashboard-content">
        <Header />
        <div className="dashboard-main">
          <h2>Dashboard</h2>

          <div className="cards">
           <Link to="/wallet" className='link'><CardSingleButton
              title="Wallet Balance"
              amount="5,000"
              icon={<IoWalletOutline />}
              buttonIcon={<IoIosAdd />}
              buttonText="Load Wallet"
              color="#092C4C"
            /></Link> 
            <Link to="/saving" className='link'><CardSingleButton
              title="Savings"
              amount={totalSavings}
              icon={<BiSolidCoinStack />}
              buttonIcon={<FaArrowUp />}
              buttonText="Add Money"
              color="#786EFF"
            /></Link>
            <Link to="/loan" className='link'><CardDoubleButton
              title="Loans"
              amount={loanBalance}
              icon={<FaMoneyBillWave />}
              color="#F07D5B"
            /></Link>
            <CardDoubleButton
              title="Credit Sales"
              amount="10,000"
              icon={<IoGiftSharp />}
              color="#6D6D6D"
            />
          </div>

          <div className="histories">
            <History
              title="Saving Histories"
              transactions={savingsData.slice(0, 6)}
            />
            <History
              title="Loan Histories"
              transactions={loanTransactions.slice(0, 6)}
            />
          </div>

          <div className="end">
            <h2>Credit Ratings</h2>
            <p>
              Improve your credit ratings by being punctual in your savings and loan repayment.
              This will also speed up your loan processing whenever you request for loan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};


function CardSingleButton({ title, amount, icon, buttonIcon, buttonText, color }) {
  return (
    <div className="card">
      <div className="card-top">
        <p>{title}</p>
        <div className="icon" style={{ backgroundColor: color }}>{icon}</div>
      </div>
      <h2>NGN {amount.toLocaleString('en-NG', {minimumFractionDigits: 2,})}</h2>
      <button style={{ backgroundColor: color }}>
        {buttonIcon} {buttonText}
      </button>
    </div>
  );
}

function CardDoubleButton({ title, amount, icon, color }) {
  return (
    <div className="card">
      <div className="card-top">
        <p>{title}</p>
        <div className="icon" style={{ backgroundColor: color }}>{icon}</div>
      </div>
      <h2>NGN {amount.toLocaleString('en-NG', {minimumFractionDigits: 2,})}</h2>
      <div className="buttons">
        <button style={{ backgroundColor: color }}>
          <FaArrowUp /> Request
        </button>
        <button
          style={{
            border: `1px solid ${color}`,
            color: color,
            background: 'transparent',
          }}
        >
          <FaArrowDown /> Repay
        </button>
      </div>
    </div>
  );
}


function History({ title, transactions }) {
  const navigate = useNavigate();

  const handleViewAll = () => {
    if (title === "Saving Histories") {
      navigate("/saving");
    } else if (title === "Loan Histories") {
      navigate("/loan");
    }
  };

  return (
    <div className="history">
      <div className="header">
        <h2>{title}</h2>
        <p onClick={handleViewAll} style={{ cursor: 'pointer', color: '#092C4C' }}>
          View All
        </p>
      </div>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions && transactions.length > 0 ? (
            transactions.map((item, index) => (
              <tr key={index}>
                <td>{new Date().toLocaleDateString()}</td>
                <td>{item.description}</td>
                <td>NGN {Number(item.amount).toLocaleString('en-NG', {
                  minimumFractionDigits: 2,
                })}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ textAlign: 'center' }}>
                No {title === 'Saving Histories' ? 'savings' : 'loan'} transactions yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}


export default Dashboard;
