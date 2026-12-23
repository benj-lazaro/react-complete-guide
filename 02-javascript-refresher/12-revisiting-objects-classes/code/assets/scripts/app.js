// A JavaScript object literal
const user = {
  name: "Max",
  age: 44,
  greet() {
    console.log("Hi there!");
    console.log(this.age); // Access the property "age" of this object
  },
};

// Access the JavaScript object "user"
console.log(user);

// Access the property "name" of theJavaScript object "user"
console.log(user.name);

// Access the method "greet()" of the JavaScript object "user"
user.greet();

// A JavaScript Class
class User {
  // Constructor method
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // Class method
  greet() {
    console.log("Be seeing you.");
  }
}

// Instantiating the Class "User" into an object
const user1 = new User("John Wick", 60);

// Access the object "user1"
console.log(user1);

// Access specific properties of the object "user1"
console.log(user1.name);
console.log(user1.age);

// Access the method "greet()" of the object "user1"
user1.greet();
