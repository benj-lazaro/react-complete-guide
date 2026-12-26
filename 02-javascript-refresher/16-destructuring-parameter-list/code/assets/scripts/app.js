// Destructuring (an object) via function parameter list & using an alias
function userDetail({ name: userName, age: userAge }) {
  console.log(`${userName}`);
  console.log(`${userAge}`);
}

const userAccount = {
  name: "John Wick",
  age: 60,
};

userDetail(userAccount);
