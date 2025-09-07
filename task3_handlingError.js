/*
Task 03:Handling Errors with Async/Await
Modify the awaitCall function to handle errors gracefully. 
If the API call fails, catch the error and log a 
user-friendly error message.

Chaining Async/Await: Write a function chainedAsyncFunctions
 that calls three separate async functions sequentially. 
 Each function should log a message after a delay of 1 second. 
 Chain these functions using await.
 */


// Helper function to simulate delay
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Simulated API call that can fail
function fakeApiCall(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) resolve("API response received!");
      else reject("API failed");
    }, 1000);
  });
}

// Part 1: Handling errors with async/await
async function awaitCall(TrueOrFalse) {
  try {
    // Change to false to simulate error
    const response = await fakeApiCall(TrueOrFalse);
    console.log(response);
  } catch (error) {
    console.error("Oops! Something went wrong. Please try again later.");
  }
}

// Example usage
awaitCall(true);
awaitCall(false);


// Part 2: Chaining async functions sequentially
async function firstFunction() {
  await delay(1000);
  console.log("First function done");
}

async function secondFunction() {
  await delay(1000);
  console.log("Second function done");
}

async function thirdFunction() {
  await delay(1000);
  console.log("Third function done");
}

async function chainedAsyncFunctions() {
  await firstFunction();
  await secondFunction();
  await thirdFunction();
}

// Example usage
chainedAsyncFunctions();
