import { multiply } from "./operations.js";

const a = 6;
const b = 7;

const result = multiply(a, b);

let numberType = "Odd Number";
if (typeof result === "number" && result % 2 === 0) {
  numberType = "Even Number";
}

console.log(`${a} × ${b} = ${result} (${numberType})`);
