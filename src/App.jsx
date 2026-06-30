import React from 'react'
import Navbar from './Components/Navbar'
import DashBoard from './DashBoard'
import ListGroup from './ListGroup'
import Form from './Components/Form'

const App = () => {
  return (
    <>
     <Navbar/>
   <div className='p-8  '>
    <Form/>
    <DashBoard/>
    <ListGroup/>
   

       
      

   </div>
    </>
  )
}

export default App