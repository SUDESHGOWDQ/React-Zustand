import React from 'react'
import { useCounterStore } from './CounterStore/Store'

const App = () => {
	const {count, increment, decrement} = useCounterStore();
  return (
	<div>
	 <h1>{count}</h1>
	 <button onClick={increment}>Increment</button>
	 <button onClick={decrement}>Decrement</button>
	</div>
  )
}

export default App