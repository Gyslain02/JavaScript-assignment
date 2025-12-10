export function convertCelsius(celsius) {
  if (typeof celsius !== "number") 
    return "Invalid input";

  const fahrenheit = (celsius * 9/5) + 32;

  let condition;
  if (celsius > 30) {
    condition = "Hot";
  } else if (celsius >= 15) {
    condition = "Warm";
  } else {
    condition = "Cold";
  }

  return `${celsius}°C = ${fahrenheit}°F (${condition})`;
}
