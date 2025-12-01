import React, { useState } from 'react'
import Nav from './components/Nav';
import Dashboard from './components/Dashboard';
import Transaction from './components/Transaction';
import Popup from './components/Popup';


const App = () => {

  const [showModel, setShowModel] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [deleteId, setDeleteId] = useState(false)


  const handleModel = () => {
    setShowModel(showModel ? false : true)
  }

  const [transactions, setTransactions] = useState([
    { id: 1, text: "Savings", amount: 5000 },
    { id: 2, text: "Groceries", amount: -1000 }
  ]);

  const [edit, setEdit] = useState({
    transaction: {},
    isEdit: false
  })



  // SHOW POP-UP

  const askDelete = (id) => {
    setDeleteId(id)
    setShowPopup(true)
  }



  // POP-UP NO

  const cancel = () => {
    setShowPopup(false)
  }



  // POP-UP YES

  // const confirm = (id) => {
  //   setTransactions(transactions.filter(transaction => transaction.id !== id))
  //   setShowPopup(false)
  // }

  const confirm = () => {
    setTransactions(prev => prev.filter(transaction => transaction.id !== deleteId));
    setShowPopup(false);
    setDeleteId(null);
  };



  // REMOVE-TRANSACTION

  // const removeTransaction = (id) => {
  //  setTransactions(transactions.filter(transaction => {
  //   if(transaction.id!==id){
  //     return transaction
  //   }
  //  }))

  // setTransactions(transactions.filter(transaction => transaction.id !== id))
  // }


  // ADD-TRANSACTION

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction])
  }

  // EDIT-TRANSACTION

  const editTransaction = (oldTransaction) => {
    setEdit({
      transaction: oldTransaction,
      isEdit: true
    })
    setShowModel(true)
  }


  // UPDATE-TRANSACTION

  const update = (updatedTransaction) => {
    // setTransactions(
    //   transactions.map((transaction) => {
    //     if (transaction.id === updatedTransaction.id) {
    //       return updatedTransaction
    //     } else {
    //       return transaction
    //     }
    //   }))

    setTransactions(transactions.map((transaction) => transaction.id === updatedTransaction.id ? updatedTransaction : transaction))

    setEdit({ transaction: {}, isEdit: false })
    setShowModel(false)
  }


  return (
    <div className="min-h-screen bg-[#F5F7E6] p-6 flex justify-center items-start">
      <div
        className="w-full max-w-5xl bg-white shadow-xl rounded-2xl border border-gray-200 p-6"
        style={{ background: "#F5F7E6" }}>

        <Nav handleModel={handleModel} />

        <Dashboard showModel={showModel} handleModel={handleModel} transactions={transactions} addTransaction={addTransaction} edit={edit} update={update} />

        <h3 className={showModel ? "text-xl font-semibold text-gray-800 md:mt-85 mb-3" : "text-xl font-semibold text-gray-800 mb-3"}>Recent Transactions :</h3>

        <Transaction transactions={transactions} editTransaction={editTransaction} showPopup={showPopup} askDelete={askDelete} />

        {showPopup && <Popup cancel={cancel} confirm={confirm}/>}

      </div>
    </div>
  )
}



export default App;





















{/* <div className="p-6 bg-[#C3D9B5] rounded-xl border border-gray-300">
          <form className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">

            <div className="md:col-span-2">
              <label className="text-sm text-gray-700">Description</label>
              <input type="text" placeholder="Add description" className="w-full mt-1 rounded-lg border border-gray-400 px-3 py-2 bg-white" />
            </div>

            <div>
              <label className="text-sm text-gray-700">Amount</label>
              <input type="number" placeholder="0" className="w-full mt-1 rounded-lg border border-gray-400 px-3 py-2 bg-white" />
            </div>

            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-lg border border-gray-600 text-gray-900 bg-white hover:bg-gray-200">Add</button>
              <button className="px-4 py-2 rounded-lg border border-gray-600 text-gray-900 bg-white hover:bg-gray-200">Clear</button>
            </div>

          </form>
        </div> */}