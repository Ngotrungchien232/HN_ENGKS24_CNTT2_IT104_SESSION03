"use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
// Chuyển string | number thành number, nếu không hợp lệ trả về undefined
function toNumber(value) {
  const parsed = Number(value);
  return isNaN(parsed) ? undefined : parsed;
}
// Các hàm tính cơ bản
function add(a, b) {
  return a + b;
}
function subtract(a, b) {
  return a - b;
}
function multiply(a, b) {
  return a * b;
}
function divide(a, b) {
  return b === 0 ? "Không thể chia cho 0" : a / b;
}
function power(base, exponent) {
  return Math.pow(base, exponent);
}
function sqrt(base, root) {
  return root === 0 ? "Căn bậc 0 không hợp lệ" : Math.pow(base, 1 / root);
}
function factorial(n) {
  if (n < 0) return "Không tính giai thừa số âm";
  let result = 1;
  for (let i = 1; i <= n; i++) result *= i;
  return result;
}
// Hàm xử lý sự kiện khi bấm nút
function calculate(operation) {
  const input1 = document.getElementById("input1").value;
  const input2 = document.getElementById("input2").value;
  const num1 = toNumber(input1);
  const num2 = toNumber(input2);
  let result;
  switch (operation) {
    case "add":
      if (num1 !== undefined && num2 !== undefined) result = add(num1, num2);
      else result = "Dữ liệu không hợp lệ";
      break;
    case "subtract":
      if (num1 !== undefined && num2 !== undefined)
        result = subtract(num1, num2);
      else result = "Dữ liệu không hợp lệ";
      break;
    case "multiply":
      if (num1 !== undefined && num2 !== undefined)
        result = multiply(num1, num2);
      else result = "Dữ liệu không hợp lệ";
      break;
    case "divide":
      if (num1 !== undefined && num2 !== undefined) result = divide(num1, num2);
      else result = "Dữ liệu không hợp lệ";
      break;
    case "power":
      if (num1 !== undefined && num2 !== undefined) result = power(num1, num2);
      else result = "Dữ liệu không hợp lệ";
      break;
    case "sqrt":
      if (num1 !== undefined && num2 !== undefined) result = sqrt(num1, num2);
      else result = "Dữ liệu không hợp lệ";
      break;
    case "factorial":
      if (num1 !== undefined) result = factorial(num1);
      else result = "Dữ liệu không hợp lệ";
      break;
    default:
      result = "Phép toán không hợp lệ";
  }
  document.getElementById("result").innerText = "Kết quả: " + result;
}
//# sourceMappingURL=bai9.js.map
