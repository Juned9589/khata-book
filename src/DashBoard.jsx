import React, { useContext } from 'react'
import TransactionContext from './Context/TransactionContext'

const DashBoard = () => {
    
    const {Transaction} = useContext(TransactionContext)

    let totalIncome = Transaction.filter((item) => item.amount > 0 ).reduce((acc , Transaction) => acc + Transaction.amount , 0)
      
    let totalExpense = Transaction.filter((item) => item.amount < 0 ).reduce((acc , Transaction) => acc + Transaction.amount , 0)

    let totalBalance = Transaction.reduce((acc , Transaction) => acc + Transaction.amount , 0)


  return (
   
     <div className= ' my-4 grid grid-cols-1 md:grid-cols-3 gap-4'>
       <div className='bg-green-500 p-4'>
      <h1 className='text-2xl font-semibold text-white '>Total Income:</h1>
      <h2 className='text-3xl font-black text-white mt-2'>{totalIncome}</h2>
     </div>
     <div className='bg-red-500 p-4'>
      <h1 className='text-2xl font-semibold text-white '>Total Expense:</h1>
      <h2 className='text-3xl font-black text-white mt-2'>{totalExpense}</h2>
     </div>
     <div className='bg-yellow-500 p-4'>
      <h1 className='text-2xl font-semibold text-white '>Total Balance:</h1>
      <h2 className='text-3xl font-black text-white mt-2'>{totalBalance}</h2>
     </div>
     </div>
  )
}

export default DashBoard