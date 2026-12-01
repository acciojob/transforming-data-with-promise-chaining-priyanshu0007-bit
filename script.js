//your JS code here. If required.
const ip = document.getElementById("ip");
const btn = document.getElementById("btn");
const output = document.getElementById("output");

// Helper: returns a promise that resolves with `value` after `ms` milliseconds
function delay(value, ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

btn.addEventListener("click", function () {
  const startValue = Number(ip.value);

  // Step 1: initial promise – 2 s, show original number
  delay(startValue, 2000)
    .then((num) => {
      output.textContent = `Result: ${num}`;
      return delay(num * 2, 2000); // Step 2: multiply by 2, 2 s
    })
    .then((num) => {
      output.textContent = `Result: ${num}`;
      return delay(num - 3, 1000); // Step 3: subtract 3, 1 s
    })
    .then((num) => {
      output.textContent = `Result: ${num}`;
      return delay(num / 2, 1000); // Step 4: divide by 2, 1 s
    })
    .then((num) => {
      output.textContent = `Result: ${num}`;
      return delay(num + 10, 1000); // Step 5: add 10, 1 s
    })
    .then((num) => {
      output.textContent = `Final Result: ${num}`;
    });
});