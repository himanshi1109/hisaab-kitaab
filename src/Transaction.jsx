import React from 'react'
import TransactionItems from './components/TransactionItems';


const Transaction = ({transactions , removeTransaction , editTransaction}) => {

  if(transactions.length === 0){
    return(
      <h1 className='mt-9 text-center text-[#7C8F75] font-bold text-2xl'>No Transactions Yet!</h1>
    )
  }

  return (

    <ul>
      {
        transactions.map(transaction => <TransactionItems key={transaction.id} transaction={transaction} removeTransaction={removeTransaction} editTransaction={editTransaction}/>)
      }
    </ul>

  )
}

export default Transaction;
