import React from 'react'
import TransactionItems from './TransactionItems';


const Transaction = ({transactions , editTransaction , showPopup , askDelete}) => {

  if(transactions.length === 0){
    return(
      <h1 className='mt-9 text-center text-[#7C8F75] font-bold text-2xl'>No Transactions Yet!</h1>
    )
  }

  return (

    <ul>
      {
        transactions.map(transaction => <TransactionItems key={transaction.id} transaction={transaction} editTransaction={editTransaction} showPopup={showPopup} askDelete={askDelete}/>)
      }
    </ul>

  )
}

export default Transaction;
