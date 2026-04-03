import { useCounterStore } from "../store/counterStore";

export default function CounterValue() {
  const count = useCounterState((state) => state.count);
  
  return <h2>Count: {count}</h2>;
}