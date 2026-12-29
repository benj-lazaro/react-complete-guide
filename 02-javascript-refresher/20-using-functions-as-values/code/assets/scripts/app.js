// Declared functions in advance
function handleTimeout() {
  console.log("Timed out!");
}

const handleTimeout2 = () => {
  console.log("Time is up!");
};

// Built-in function setTimeOut() accepts a function as an argument value
setTimeout(handleTimeout, 2000);

setTimeout(handleTimeout2, 3000);

setTimeout(() => {
  console.log("End of line...");
}, 4000);

// User-defined function that accepts a function as an argument value
function greeter(greetFunc) {
  // Executes the passed function
  greetFunc();
}

// Passes an defined Arrow function as an argument value
greeter(() => {
  console.log("Welcome back, Mr. Wick");
});
