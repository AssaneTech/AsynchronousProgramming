/*
Task 05: Awaiting Parallel Calls
Write a function parallelCalls that takes an array of URLs
and fetches data from each URL concurrently using Promise.all(). 
Log the responses once all requests are complete.
*/


async function parallelCalls(urls) {
  // simulate fetch for each URL
  const fetchSimulated = url => new Promise(resolve =>
    setTimeout(() => resolve(`Response from ${url}`), Math.random() * 2000)
  );

  const promises = urls.map(url => fetchSimulated(url));
  const results = await Promise.all(promises);
  console.log("All responses:", results);
}

// Example usage
parallelCalls(["url1.com", "url2.com", "url3.com", "www.moslem.my.teacher.com"]);
