import { DECREMENT, INCREMENT } from "./actionType.counter";

//action Incrémentation du compteur
export const increment = (pas) => {
  return { type: INCREMENT, payload: pas };
};

//action décrémentation du compteur
export const decrement = () => {
  return { type: DECREMENT };
};
