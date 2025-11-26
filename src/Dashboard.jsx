import React from 'react'
import Model from './components/model';
import Transaction from './Transaction';

const Dashboard = ({ showModel, handleModel , transactions , addTransaction , edit , update}) => {

  const income = transactions
  .filter((transaction) => transaction.amount > 0)
  .reduce((acc, transaction) => acc + transaction.amount , 0)

  const expense = transactions
  .filter((transaction) => transaction.amount < 0)
  .reduce((acc, transaction) => acc + transaction.amount , 0)
 
  const balance = transactions.reduce((acc, transaction) => acc + transaction.amount , 0)


  return (
    <>
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

        <div className="p-6 rounded-xl bg-[#E0E8C8] border border-gray-300 shadow">
          <p className="text-lg text-gray-700">Income :</p>
          <p className="text-4xl font-bold text-gray-900 mt-2">{income}</p>
        </div>

        <div className="p-6 rounded-xl bg-[#C3D9B5] border border-gray-300 shadow">
          <p className="text-lg text-gray-700">Expense :</p>
          <p className="text-4xl font-bold text-gray-900 mt-2">{expense}</p>
        </div>

        <div className="p-6 rounded-xl bg-[#7C8F75] border border-gray-300 shadow">
          <p className="text-lg text-white">Balance :</p>
          <p className="text-4xl font-bold text-white mt-2">{balance}</p>
        </div>

        <Model showModel={showModel} handleModel={handleModel} addTransaction={addTransaction} edit={edit} update={update}/>


      </div>
    </>
  )
}

export default Dashboard;
