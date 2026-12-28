const userPassword = prompt("Enter your password");

// Control structure if statement
if (userPassword === "Hello") {
  console.log("Access granted");
} else if (userPassword === "hello") {
  console.log("Access granted");
} else {
  console.log("Access not grated");
}

const hobbies = ["Reading", "Cooking"];

// Control structure for..of loop
for (const hobby of hobbies) {
  console.log(hobby);
}
