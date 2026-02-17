import React from 'react'
import { ArrowRight } from 'lucide-react'
const RightCardContent = (props) => {
    //console.log(props.color);
  return (
    <div>
    <div className='absolute top-0 left-0 h-full w-full  p-3 flex flex-col justify-between'>
         <h2 className='bg-white rounded-full  text-2xl font-semibold h-10 w-10 flex justify-center items-center'>{props.id+1}</h2>
         <div>
          <p className='text-sm leading-normal text-white-500 mb-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
          <div className='flex justify-between'>
            <button style={{backgroundColor:props.color}} className=' text-white font-medium px-5 py-2
            rounded-full'>{props.tag}</button>
            <button className=' text-white font-medium px-2 py-1
            rounded-full'>
              <ArrowRight />
            </button>
          </div>
         </div>
      </div>
    </div>
  )
}

export default RightCardContent
