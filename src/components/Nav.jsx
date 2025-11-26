import React from 'react'
import { FaPlus } from 'react-icons/fa';

const Nav = ({handleModel}) => {
  return (
    <>
      <nav className="flex justify-between items-center gap-4 mb-8 bg-[#E0E8C8] p-4 rounded-xl">
        <div className='flex items-center gap-4 bg-[#E0E8C8]'>
          <div className="w-14 h-14 rounded-lg bg-[#A7C4A0] flex items-center justify-center text-2xl font-bold text-white shadow">
          HK
        </div>
          <h1 className="text-3xl font-semibold text-gray-800 tracking-wide">Hisaab-Kitaab</h1>
        </div>
        <button onClick={handleModel} className='bg-[#A7C4A0] p-3 rounded-full hover:bg-[#7C8F75]'><FaPlus className='text-white' /></button>
      </nav>
    </>
  )
}

export default Nav;
