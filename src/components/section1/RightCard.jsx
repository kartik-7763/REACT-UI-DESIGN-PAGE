

import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  //console.log(props.color);
  return (
    <div className='h-full w-50 shrink-0 overflow-hidden relative rounded-3xl'>
      <img className='h-full w-full object-cover' src={props.img} alt="" />
      <RightCardContent id={props.id} color={props.color} tag={props.tag}/>
    </div>
  )
}

export default RightCard
