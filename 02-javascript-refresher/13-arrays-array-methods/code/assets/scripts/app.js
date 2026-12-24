// Create an array
const hobbies = ["sports", "cooking", "reading"];
console.log(hobbies);

// Access the 1st element of the array
console.log(hobbies[0]);

// Using the ".push()" method
hobbies.push("hacking");
console.log(hobbies);

// Using the ".findIndex()" method
// Returns the target element's index if expression evaluates to true
const index = hobbies.findIndex((item) => item === "hacking");
console.log(index);

const editedHobbies = hobbies.map((item) => item.toUpperCase() + "!");
console.log(editedHobbies);

const hobbiesObj = hobbies.map((item) => ({ text: item }));
console.log(hobbiesObj);
