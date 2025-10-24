import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './redux/counterSlice'
import { useState } from 'react'

const Counter = () => {
  const [amount, setAmount] = useState(0)
  const {count} = useSelector(state=>state.counterReducer)
  const dispatch = useDispatch()

  const handleIncrementAmount = ()=>{
    if(amount){
      //dispatch action
      dispatch(incrementByAmount(+amount))
    }else{
      alert("Please Enter an Amount...!!")
    }
  }

  return (
    <div>
        <div className="container d-flex justify-content-center align-items-center border border-light w-50">
        <div className="text-center">
          <h2 className="fs-1 text-center p-4 fw-bold">{count}</h2>

          <button className="btn btn-warning me-5 p-2 ms-4" onClick={()=>dispatch(decrement())}>Decrement</button>
          <button className="btn btn-danger me-5 p-2 ms-4" onClick={()=>dispatch(reset())}>Reset</button>
          <button className="btn btn-success me-5 p-2 ms-4" onClick={()=>dispatch(increment())}>Increment</button>


          <div className="d-flex justify-content-center mb-4">
            <input onChange={e=>setAmount(e.target.value)} type="text" placeholder="Enter the amount to be incremented.." className="form-control bg-light w-75 mt-4 rounded p-3" />
            <button onClick={handleIncrementAmount} className="btn btn-primary ms-3 mt-4">Increment by Amount</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Counter