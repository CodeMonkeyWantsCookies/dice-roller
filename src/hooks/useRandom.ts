import { useCallback, useState } from "react";

export function useRandom() {
  const [value, setValue] = useState<number | null>(null);
  const roll = useCallback(() => setValue(Math.random()), []);
  return { value, roll };
}