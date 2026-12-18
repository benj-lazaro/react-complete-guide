// Importing a named export value
// import { apiKey } from "./util.js";
// console.log(apiKey);

// Importing an export default value
// import apiKey from "./util.js";
// console.log(apiKey);

// Importing default & named exports collectively as an object
// import * as util from "./util.js";
// console.log(util.default);
// console.log(util.abc);
// console.log(util.apiKey);

// Importing a named export using an alias
import { apiKey, abc as content } from "./util.js";
console.log(apiKey);
console.log(content);
