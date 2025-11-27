// delayedMessage.js
console.log("Message 1");

// schedule Message 2 after 2 seconds (2000 milliseconds)
setTimeout(() => {
  console.log("Message 2 after 2 seconds");
}, 2000);

// immediate message after Message 1
console.log("Message 3");
