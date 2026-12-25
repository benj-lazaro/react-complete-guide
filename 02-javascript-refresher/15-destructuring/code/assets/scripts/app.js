// Destructuring an array
const username = ["John", "Wick"];

const [firstName, lastName] = username;
console.log(firstName);
console.log(lastName);

// Destructuring an object
const userAccount = {
  name: "John Wick",
  age: 60,
};

// Using an alias "userName" for the property "name"
const { name: userName, age } = userAccount;

console.log(userName);
console.log(age);
