// Experiment 1: Node.js Event-Driven Programming and Event Loop
// 1. Create a custom EventEmitter that triggers "greet" and "exit" events.
// 2. Simulate DOM-like event handling using the events module.
// 3. Visualize the event loop using process.nextTick(), setTimeout(), and setImmediate().

// Import the EventEmitter class from the built-in 'events' module
const EventEmitter = require('events');

// --- Part 1: Custom EventEmitter ("greet" and "exit") ---
const customEmitter = new EventEmitter();

// Register a listener for the "greet" event
customEmitter.on('greet', (name) => {
  console.log(`Hello, ${name}!`);
});

// Register a listener for the "exit" event
customEmitter.on('exit', (code) => {
  console.log(`Exit event received with code ${code}.`);
});

// Emit (trigger) the custom events
customEmitter.emit('greet', 'Student');
customEmitter.emit('exit', 0);

// --- Part 2: Simulate DOM-like event handling ---
const button = new EventEmitter();

// Register two listeners for the same "click" event
button.on('click', () => {
  console.log('Listener 1: button clicked');
});

button.on('click', () => {
  console.log('Listener 2: update interface');
});

// Emit the "click" event to execute both listeners
button.emit('click');

// --- Part 3: Visualize the Event Loop ---
console.log('1. Synchronous start');

// Runs before the event loop moves to timers/check phases
process.nextTick(() => {
  console.log('2. process.nextTick callback');
});

// Scheduled in the timers phase
setTimeout(() => {
  console.log('3. setTimeout callback');
}, 0);

// Scheduled in the check phase
setImmediate(() => {
  console.log('4. setImmediate callback');
});

console.log('5. Synchronous end');
