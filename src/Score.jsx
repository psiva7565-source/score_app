import { useState } from 'react'
// import {Button} from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Score = (pr) => {
    const [count, setCount] = useState(0);
    function add1() {
        setCount(count + 1)
        console.log(count);
    }

    function add2() {
        setCount(count + 2)
        console.log(count);
    }

    function add3() {
        setCount(count + 3)
        console.log(count);
    }

    function add5() {
        setCount(count + 5)
        console.log(count);
    }

    function add4() {
        setCount(count + 4)
        console.log(count);
    }

    function add6() {
        setCount(count + 6)
        console.log(count);

    }
    return (
        <div className='d-flex justify-content-center align-items-center mt-5'>
            <Card className='justify-content-center card' style={{ height:'460px', width: '480px' }}>
                <h1 className='text-center mb-5 num ms-5 me-5'>{count}</h1>
                <div>
                    <div className="row justify-content-center text-center">
                    <button className='col-3 ms-3 me-3 add1 p-4' onClick={add1}> {pr.use} 1 </button>
                    <button className='col-3 ms-3 me-3 add2 p-4' onClick={add2}> {pr.use} 2 </button>
                    <button className='col-3 ms-3 me-3 add3 p-4' onClick={add3}> {pr.use} 3 </button>
                    <button className='col-3 mt-4 ms-3 me-3 add4 p-4' onClick={add4}> {pr.use} 4 </button>
                    <button className='col-3 mt-4 ms-3 me-3 add5 p-4' onClick={add5}> {pr.use} 5 </button>
                    <button className='col-3 mt-4 ms-3 me-3 add6 p-4' onClick={add6}> {pr.use} 6 </button>
                </div>
                </div>
            </Card>
        </div>
    )
}

export default Score