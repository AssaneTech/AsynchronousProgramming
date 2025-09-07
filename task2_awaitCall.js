/*
Task 02:Awaiting a Call
Create an async function awaitCall that simulates 
fetching data from an API. Use await to wait for 
the API response and then log the data. 
*/

// Simulate an API call
function fakeApiCall() {
  return new Promise(resolve => {
    setTimeout(resolve({data : "API response"}), 1000);
  });
}

async function awaitCall() {
  const response = await fakeApiCall();
  console.log("Data received:", response.data);
}

// Example usage
awaitCall();
