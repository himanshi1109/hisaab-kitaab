import React from 'react'
import Transaction from './Transaction';

const Popup = ({ cancel, confirm}) => {
    return (
        <div className="fixed inset-0 bg-transparent bg-opacity-30 backdrop-blur-sm flex justify-center items-center z-50">
            <div className="fixed bg-[#F5F7E6] p-6 rounded-2xl shadow-xl w-80 text-center">

                <h2 className="text-xl font-semibold mb-4">Delete Transaction?</h2>
                <p className="text-gray-600 mb-6">Are you sure you want to delete this transaction? </p>

                <div className="flex gap-5 justify-center items-center">
                    <button onClick={cancel}
                        className="px-6 py-2 rounded-lg bg-gray-300 hover:bg-gray-400">
                        No
                    </button>

                    <button onClick={confirm}
                        className="px-6 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600">
                        Yes
                    </button>
                </div>

            </div>
        </div>
    );
};
export default Popup;
