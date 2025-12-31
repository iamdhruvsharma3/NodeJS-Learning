const EventEmitter = require("events");
const myEmitter = new EventEmitter();

const sayHello = () => {
  console.log("Hello User");
};

const sayHi = () => {
  console.log("Hi User");
};

const greet = () => {
  console.log("Greetings User");
};

myEmitter.on("userJoined", sayHello);
myEmitter.on("userJoined", sayHi);
myEmitter.on("userJoined", greet);

myEmitter.emit("userJoined");
