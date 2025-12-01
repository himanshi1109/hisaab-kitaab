import React from 'react'
import { FaEdit, FaTrash } from 'react-icons/fa'

const TransactionItems = ({ transaction , editTransaction , askDelete}) => {
    return (
        <div>
            <div className={transaction.amount > 0 ? "p-6 bg-[#E0E8C8] rounded-xl border border-gray-300 mb-6" : "p-6 bg-red-200 rounded-xl border border-gray-300 mb-6"}>
                <div className="flex justify-between items-center">

                    <div>
                        <p className="text-3xl font-bold text-gray-800">{transaction.amount}</p>
                        <p className="text-lg text-gray-700">{transaction.text}</p>
                    </div>

                    <div className="flex gap-3">
                        <button onClick={() => editTransaction(transaction)} className={transaction.amount > 0 ? "px-4 py-2 rounded-lg border border-gray-600 text-sm text-gray-900 hover:bg-[#7C8F75] hover:text-white cursor-pointer flex":"px-4 py-2 rounded-lg border border-gray-600 text-sm text-gray-900 hover:bg-black hover:text-white cursor-pointer flex"}><span>EDIT</span><FaEdit className='ml-1 mt-0.5' /></button>
                        <button onClick = {() => askDelete(transaction.id)} className={transaction.amount > 0 ? "px-4 py-2 rounded-lg border border-gray-600 text-sm text-gray-900 hover:bg-[#7C8F75] hover:text-white cursor-pointer flex" : "px-4 py-2 rounded-lg border border-gray-600 text-sm text-gray-900 hover:bg-red-500 hover:text-white cursor-pointer flex"}><span>DELETE</span><FaTrash className='ml-1 mt-0.5' /></button>
                        {/* <button onClick = {() => removeTransaction(transaction.id)} className={transaction.amount > 0 ? "px-4 py-2 rounded-lg border border-gray-600 text-sm text-gray-900 hover:bg-[#7C8F75] hover:text-white cursor-pointer flex" : "px-4 py-2 rounded-lg border border-gray-600 text-sm text-gray-900 hover:bg-red-500 hover:text-white cursor-pointer flex"}><span>DELETE</span><FaTrash className='ml-1 mt-0.5' /></button> */}
                    </div>

                </div>
            </div>
        </div>
    )
} 

export default TransactionItems
