import React from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, decrementByAmount, increment, incrementByAmount } from "./Redux/features/counterSlice";

const App = () => {
  const dispatch = useDispatch(); // button click pe kaam karwana hai.
  const count = useSelector((state) => { // button clip ke UI pe change show karwana hai.
    return state.counter.value;
  });

  const [num, setNum] = useState();

  return (
    <>
      <div id="main">
        <h2>{count}</h2>
        <input 
          type="number" 
          onChange={(e) => {
            setNum(e.target.value);
        }} />
        <div>
          <button onClick={() => dispatch(increment())}>Increase</button>
          <button onClick={() => dispatch(decrement())}>Decrease</button>
        </div>
        <div>
          <button onClick={() => dispatch(incrementByAmount(Number(num)))}>Increase by amount</button>
          <button onClick={() => dispatch(decrementByAmount(Number(num)))}>Decrease by amount</button>
        </div>
      </div>
    </>
  );
};

export default App;
