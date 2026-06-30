import React, { useContext } from 'react'
import TransactionContext from './Context/TransactionContext'

const ListItems = ({Transaction}) => {
    const {dispatch} = useContext(TransactionContext)

    const handleRemove = (id) => {
        dispatch({type : "Remove" , payload: id})
    } 
     
     const handleEdit = (Transaction) => {
        dispatch({ type : "Edit_Transaction" , payload: Transaction})
     }   
  

  return (
      <li className= ' relative p-4 border border-gray-400'>
          <p className='text-sm text-gray-500 my-4'>#id {Transaction.id}</p>
          <h1 className='text-2xl font-bold my-2'> {Transaction.amount}</h1>
          <h2 className='text-lg my-2 font-semibold'>{Transaction.text }</h2>
          <div className='absolute bottom-5 right-5'>
            <button onClick={() => handleEdit(Transaction)} className='bg-yellow-400 hover:bg-yellow-500 cursor-pointer p-2 rounded-md mx-2 text-white font-semibold'>Edit</button>
            <button onClick={() => handleRemove(Transaction.id) } className='bg-red-500 hover:bg-red-600 cursor-pointer p-2 rounded-md mx-2 text-white font-semibold'>Delete</button>
          </div>
        </li>
  )
}

export default ListItems