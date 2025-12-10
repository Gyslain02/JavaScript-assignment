export function greet(time) {
  let greeting;

  if (typeof time !== "number" || time < 0 || time > 23) {
    return "Invalid input";
  }

  if (time < 12) {
    greeting = "Good morning";
  } else if (time < 18) {
    greeting = "Good afternoon";
  } else {
    greeting = "Good evening";
  }

  return `${greeting}! The current hour is ${time}.`;
}
