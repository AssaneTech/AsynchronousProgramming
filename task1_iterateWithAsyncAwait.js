/*
TASK1:Task 01 – Iterating with Async/Await
Write an async function iterateWithAsyncAwait
that takes an array of values and logs each 
value with a delay of 1 second between logs.
*/

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function iterateWithAsyncAwait(values) {
  for (const value of values) {
    console.log(value);
    await delay(1000); // wait 1 second between logs
  }
}

// Example usage
iterateWithAsyncAwait([1, 2, 3, 4]);

