import React from 'react'
import Navbar from './Navbbar'
import Page1Content from './Page1Content'
const  Section1 = (props) => {
  return (
    <div className='h-screen w-full bg-white-600'>
    
      <Navbar/>
      <Page1Content Users={props.Users}/>
    </div>
  )
}

export default  Section1
