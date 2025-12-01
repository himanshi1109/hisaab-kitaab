import React, { useEffect, useState } from 'react'

const Model = ({ showModel, handleModel, addTransaction, edit, update }) => {

    const [text, setText] = useState("")
    const [amount, setAmount] = useState("")

    useEffect(() => {
        if (edit.isEdit) {
            setText(edit.transaction.text)
            setAmount(edit.transaction.amount)
        } else {
            setText("")
            setAmount("")
        }
    }, [edit])

    const handleSave = (e) => {
        e.preventDefault()

        const numericAmount = Number(amount)
        
        if (edit.isEdit) {
            update({
                id: edit.transaction.id,
                text,
                amount: numericAmount
            })
        } else {
            addTransaction({
                id: crypto.randomUUID(),
                text,
                amount: numericAmount
            })
        }
        setText("")
        setAmount("")
        handleModel()
    }

    const handleClose = (e) => {
        e.preventDefault()
        setText("")
        setAmount("")
        handleModel()
    }


    return (
        <div className={showModel ? "duration-150 absolute h-full w-full md:h-[71vh]" : "hidden"}>
            <div className=" flex  flex-col absolute z-1 h-full p-10 w-full bg-[#A9C3A1] rounded-xl ">

                <form onSubmit={handleSave}>

                    <h1 className='font-bold mb-10 text-2xl text-black text-center'>Enter Your Transaction details</h1>

                    <p><label htmlFor="transactionName" className='ml-2 text-[#6F866F] font-semibold text-md font-sans italic'>Transactions</label></p>
                    <input required onChange={(e) => setText(e.target.value)} value={text} type="text" name="transactionName" id="transactionName"
                        className='border-2 bg-[#F4F5E6] w-full mb-4 text-lg p-1 rounded-xl capitalize'
                    />
                    <p><label htmlFor="Amount" className='ml-2 text-[#6F866F] font-semibold text-md font-sans italic'>Amount</label></p>
                    <input required onChange={(e) => setAmount(e.target.value)} value={amount} type="number" name="Amount" id="Amount"
                        className='border-2 bg-[#F4F5E6] w-full text-lg p-1 rounded-xl'
                    />

                    <button type='submit' className='my-4 mt-3 md:mt-11 text-center w-full bg-[#6F866F] hover:bg-[#5A725A] active:bg-teal-100 active:text-black cursor-pointer p-2 rounded-xl'>Save Transaction</button>
                    <button onClick={handleClose} type='button' className='text-center w-full bg-[#D6DEB4] hover:bg-[#C6D49D] active:bg-red-100 active:text-black cursor-pointer p-2 rounded-xl'>Close</button>



                </form>

            </div>
        </div>
    )
}

export default Model
