import { createContext, useContext, useMemo, useState } from "react";
import { mathRandom } from "./adapters/random/MathRandom";
// const RandomContext = createContext(() => Math.random());

type RandomFn = () => number;
const RandomContext = createContext<RandomFn>(() => Math.random());

function RandomButton({ label = "Roll" }) {
  const getRandom = useContext(RandomContext);
  const [value, setValue] = useState<number | null>(null);
  return (
    <div>
      <button onClick={() => setValue(getRandom())}>{label}</button>
      <div style={{ marginTop: 8 }}>Value: {value ?? "—"}</div>
    </div>
  );
}

export default function App() {
  //const randomProvider = useMemo(() => () => Math.random(), []);
  const randomProvider = useMemo<RandomFn>(() => () => mathRandom.nextFloat(), []);
  
  return (
    <RandomContext.Provider value={randomProvider}>
      <h1>Dice Roller (JS)</h1>
      <RandomButton />
    </RandomContext.Provider>
  );
}