import { add, subtract, multiply, divide, power } from "./operations.js";

const results = {
  sum: add(18, 12),
  diff: subtract(38, 20),
  product: multiply(8, 4),
  quotient: divide(56, 7),
  pow: power(3, 2)
};

for (let [key, value] of Object.entries(results)) {
  console.log(`${key} → ${value}`);
}

