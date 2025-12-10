import { addTask, removeTask, listTasks } from "./todo.js";

console.log(addTask("Read Bible"));
console.log(addTask("Finalize assignment"));
console.log(addTask("Buying electronic gadget"));

console.log(removeTask("Buying electronic gadget"));

console.log(listTasks());
