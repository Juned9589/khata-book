import { createContext, useReducer } from "react";
import { TransactionReducer } from "./TransactionReducer";


const TransactionContext = createContext()

 export const TransactionProvider = ({children}) => {
        
    const initialState = { 
        Transaction: [
           {
             id: 123,
            text: "salary",
            amount: 50000
           }
        ],
        edit: {Transaction :{} , isEdit : false},
       
    }
   

    const [state , dispatch] = useReducer(TransactionReducer , initialState)

    return(
        <TransactionContext.Provider value={{...state , dispatch}}>
        {children}
        </TransactionContext.Provider>
    )
 } 

export default TransactionContext