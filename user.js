const user = { 
  firstName: "Rugamba", 
  lastName: "Gyslain", 
  age: 23, 
  city: "Kigali", 
  skills: ["React", "Node.js", "UI/UX"] 
};

const { firstName, lastName, city, skills } = user;
console.log(`${firstName} ${lastName} lives in ${city} and is skilled in ${skills.join(", ")}.`);
