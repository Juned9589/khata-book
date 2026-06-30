
import ListItems from './ListItems'
import TransactionContext from './Context/TransactionContext'
import { useContext } from 'react'

const ListGroup = () => {
    const {Transaction} = useContext(TransactionContext)

  return (
    <ul className='my-4 '>
     {
        Transaction.map(item => (
             <ListItems key={item.id} Transaction={item}/>
        ))
     }
       </ul>
  )
}

export default ListGroup