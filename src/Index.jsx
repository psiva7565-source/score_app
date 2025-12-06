import {useState} from 'react'

const Index = (word) => {
    const [count, setCount] = useState(0);
    function one() {
        setCount(count + 1)
        console.log(count);
        
    }
  return (
    <div>
    <div>
        <h1>
        {count}

    </h1>
      <button onClick={one}> {word.use} Increace </button>
    </div>
    <div>
      <button onClick={()=> setCount(count-1)}> {word.space} decreace </button>
    </div>
    </div>
  )
}

export default Index