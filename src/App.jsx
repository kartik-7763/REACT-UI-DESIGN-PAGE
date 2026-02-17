import React from 'react'
import Section1 from './components/section1/section1'

const App = () => {
  const Users = [
  {
    img:'https://images.unsplash.com/photo-1543269664-56d93c1b41a6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    color:'pink',
    tag:'satisfied'
  },
  {
    img:'https://plus.unsplash.com/premium_photo-1666264200711-9a06dbfb0fea?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    color:'cyan',
    tag:'undersrved'
  },
  {
    img:'https://images.unsplash.com/photo-1488751045188-3c55bbf9a3fa?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    color:'lightgreen',
    tag:'underbanked'
  }
]
  return (
    <div >
      <Section1 Users={Users}/>
    </div>
  )
}

export default App

