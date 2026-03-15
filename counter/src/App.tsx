import { useState } from "react";

import "./App.css";

export default function App() {
	const [count, setCount] = useState(0);
	const [countToSet, setCountToSet] = useState(0);
	const incrementHandler = () => {
		setCount((prevCount) => prevCount + 1);
	}
	const decrementHandler = () => {
		setCount((prevCount) => Math.max(prevCount - 1, 0));
	}
	const resetHandler = () => { setCount(0) };
	return (
		<>
			<h1>Let's build our first project in react</h1>
			<div className="card">Count is {count}</div>
			<div>
				<button
					onClick={() => incrementHandler()}
					style={{ margin: "0 5px" }}>Increase</button>
				<button
					onClick={() => decrementHandler()}
					style={{ margin: "0 5px" }}>Decrease</button>
				<button
					onClick={() => { resetHandler() }}
					style={{ margin: "0 5px" }}>Reset</button>
			</div>
			<div style={{ margin: "5px 5px" }}>
				<input
					style={{
						width: "100px",
						border: "1px solid white",
						margin: "0 5px",
						padding: "0.6em 1.2em",
					}}
					value={countToSet}
					onChange={(e) => { setCountToSet(Number(e.target.value)) }}
					type="text" />
				<button
					style={{ margin: "0 5px" }}
					onClick={() => { setCount(Number(countToSet)) }}
				>Set to {countToSet}</button>
			</div>
		</>
	);
}
