import RightCard from './RightCard'


const RightContent = (props) => {
  //console.log(props.Users);
  return (
    <div id='right' className='h-full rounded- overflow-x-auto w-2/3 p-3 flex flex-nowrap gap-5 '>
      {props.Users.map((elem,idx)=>{
        return <RightCard key={idx} color={elem.color} id={idx} img={elem.img } tag={elem.tag}/>
      })
      }
    </div>
  )
}

export default RightContent
