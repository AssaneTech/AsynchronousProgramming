/*
Task 04:Awaiting Concurrent Requests
Create an async function concurrentRequests that makes
two API calls concurrently using Promise.all(). Log 
the combined results after both requests have resolved.
*/

function fakeApiCall1() {
  return new Promise(resolve => setTimeout(() => resolve("API 1 data"), 1000));
}

function fakeApiCall2() {
  return new Promise(resolve => setTimeout(() => resolve("API 2 data"), 1500));
}

async function concurrentRequests() {
  const results = await Promise.all([fakeApiCall1(), fakeApiCall2()]);
  console.log("Combined results:", results);
}

// Example usage
concurrentRequests();
