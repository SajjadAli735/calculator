function calculate() {
  const inputs = [];
  inputs[0] = document.getElementById("num1").value.trim();
  inputs[1] = document.getElementById("operator").value.trim();
  inputs[2] = document.getElementById("num2").value.trim();

  const num1 = parseFloat(inputs[0]);
  const num2 = parseFloat(inputs[2]);
  const operator = inputs[1];

  const resultDiv = document.getElementById("result");

  if (isNaN(num1) || isNaN(num2)) {
    resultDiv.innerText = "Result: Please enter valid numbers.";
    return;
  }

  let result;

  if (operator === "+") {
    result = num1 + num2;
  } else if (operator === "-") {
    result = num1 - num2;
  } else if (operator === "*") {
    result = num1 * num2;
  } else if (operator === "/") {
    if (num2 !== 0) {
      result = num1 / num2;
    } else {
      result = "Error: Division by zero";
    }
  } else if (operator === "%") {
    result = num1 * (num2 / 100);
  } else {
    result = "Error: Invalid operator";
  }

  resultDiv.innerText = "Result: " + result;
}
