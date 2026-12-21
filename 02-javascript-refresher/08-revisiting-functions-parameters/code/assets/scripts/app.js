// Defining a function
function createGreeting(userName, message = "Is anyone out there?") {
  return `Hi, I'm ${userName}. ${message}`;
}

// Calling the function
let greetings = createGreeting("Max", "Hello there!");
console.log(greetings);

greetings = createGreeting("John Wick", "Be seeing you.");
console.log(greetings);

greetings = createGreeting("Tony Stark of Earth-1438");
console.log(greetings);
