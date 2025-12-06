import {useState} from 'react'

const New = () => {
   const [count, setCount] = useState(0);
  return (
    <div>
       <button onClick={()=> setCount(count+1)}> Increace </button>
    </div>
   
  )
}

export default New