// import os from "node:os";

// console.log("MY OS: " + os.platform());
// console.log("Cpu architecture: " + os.arch());
// console.log("Cpu cores: " + os.cpus().length);
// console.log("Total Ram: " + os.totalmem() / 1024 / 1024);
// console.log("Free Ram: " + os.freemem());
// console.log("Host Name: " + os.hostname());

import { EventEmitter } from "node:events";

const myEmitter = new EventEmitter();

myEmitter.on("orderCreated", (name, product) => {
  console.log("Hello! I'm Bekalu.");
  console.log("Name: " + name);
  console.log("Product: " + product);
});

myEmitter.emit("orderCreated", "Bekalu", "Toyota");
