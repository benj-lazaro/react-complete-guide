const hobbies = ["Sports", "Cooking"];
const newHobbies = ["Reading"];

// Using the spread operator to merge elements of two array into a new array
const mergedHobbies = [...hobbies, ...newHobbies];
console.log(mergedHobbies);

const userAccount = {
  userName: "John Wick",
  age: 60,
};

// Using the spread operator to extract properties from an existing object into a new object
const extendedUser = {
  isAdmin: true,
  ...userAccount,
};
console.log(extendedUser);
