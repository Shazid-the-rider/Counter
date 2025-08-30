import React, { useState } from 'react'
import './Home.css'
export const Home = () => {
  const [counter, setCounter] = useState(0);
  const AddCounter =()=>{
    setCounter((prev)=>prev+1);
    setCounter((prev)=>prev+1);
  }
  const SubCounter = ()=>{
    setCounter((prev)=>prev-2);
  }

  return (
    <div>
        <div className='counter'>
              <p>Counter is : <span>{counter}</span></p>
        </div>
        <div className='jbutton'>
            <button onClick={AddCounter}>Add</button>
            <button onClick={SubCounter}>Subtract</button>
        </div>
    </div>
  )
}
