import { useCounterStore } from "../store/counterStore";
export default function Counter() {
  const { count, increase, decrease, reset } = useCounterStore();
  return (
    <div>
      <p>{count}</p>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}