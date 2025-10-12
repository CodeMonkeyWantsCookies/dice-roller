
import type { RandomPort } from '../../ports/RandomPort';
export const mathRandom: RandomPort = {
  nextFloat: () => Math.random()
};
