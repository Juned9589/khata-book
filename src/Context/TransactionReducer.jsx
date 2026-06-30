export const TransactionReducer = (state , action) => {

    switch(action.type){
        case "Remove" :
            return{
                ...state,
                Transaction: state.Transaction.filter((Transaction) => Transaction.id !== action.payload)
            }

           case "save_Transaction":
            return {
                ...state,
                Transaction: [action.payload , ...state.Transaction]
            } 
            
             case "Edit_Transaction" : 
             return {
                ...state,
                edit: {Transaction: action.payload , isEdit: true}
             }

            case "update_Transaction" : 
             return {
                ...state,
                Transaction: state.Transaction.map(Transaction => Transaction.id === action.payload.id ? action.payload : Transaction ),
                edit: {Transaction: {} , isEdit: false}
             }

            default: 
            return state
    }
    
        
}