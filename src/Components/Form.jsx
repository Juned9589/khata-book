import React, { useContext, useEffect, useState } from 'react'
import TransactionContext from '../Context/TransactionContext'

const Form = () => {
  
     const {dispatch, edit} = useContext(TransactionContext)
 
   const [ text , setText] = useState("")
   const [ amount , setAmount] = useState("")
  
    const handleSubmit = (e) => {
        e.preventDefault()
        !edit.isEdit ? 
        //save Transaction
         dispatch({
            type : "save_Transaction",
            payload: {id: crypto.randomUUID() , text , amount: parseInt(amount)}
         }):
         //update Transaction 
          dispatch({
            type : "update_Transaction",
            payload: {id: edit.Transaction.id , text , amount: parseInt(amount)}
         })
         setText("")
         setAmount("")
    }

      useEffect(() => {
       
        setText(edit.Transaction.text)
        setAmount(edit.Transaction.amount)
 
     }, [edit])

  return (
    <form onSubmit={handleSubmit} className='p-4 border border-gray-400'>
    <input required value={amount} onChange={(e) => setAmount(e.target.value)} className='border border-gray-400 w-full my-2 p-2.5 ' type="text " placeholder='enter Transaction Amount'  />
    <input required value={text} onChange={(e) => setText(e.target.value)} className='border border-gray-400 w-full my-2 p-2.5 ' type="text " placeholder='enter Transaction Detail'  />
    <button className='w-full bg-green-400 hover:bg-green-500 cursor-pointer p-2 text-lg font-bold text-white mt-4'>Save Transaction</button>
    </form>
  )
}

export default Form