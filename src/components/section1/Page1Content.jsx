import React from 'react'
import RightContent from './RightContent'
import LeftContent from './LeftContent'

const Page1Content = (props) => {
  return (
    <div className='pb-20 pt-10  flex items-center gap-10 h-[85vh]  px-18'>
      <LeftContent/>
      <RightContent Users={props.Users}/>
      
    </div>
  )
}

export default Page1Content
