function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
}

function calculate(operation) {
  const first = document.getElementById("num1").value;
  const second = document.getElementById("num2").value;
  const output = document.getElementById("result");

  if (first === "" || second === "") {
    output.textContent = "Please enter both numbers";
    return;
  }

  let result = operation(Number(first), Number(second));
  if (typeof result === "number") {
    result = Number(result.toFixed(10)); // avoids 0.30000000000000004
  }
  output.textContent = "Result: " + result;
}

document.getElementById("add").addEventListener("click", () => calculate(add));
document.getElementById("subtract").addEventListener("click", () => calculate(subtract));
document.getElementById("multiply").addEventListener("click", () => calculate(multiply));
document.getElementById("divide").addEventListener("click", () => calculate(divide));
