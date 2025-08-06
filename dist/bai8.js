"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Hàm chuyển string sang number nếu có thể, trả về undefined nếu không hợp lệ
function toNumber(value) {
    if (typeof value === "number")
        return value;
    const parsed = Number(value);
    return isNaN(parsed) ? undefined : parsed;
}
// Hàm cộng
function add(a, b) {
    const num1 = toNumber(a);
    const num2 = toNumber(b);
    if (num1 === undefined || num2 === undefined) {
        return "Dữ liệu không hợp lệ!";
    }
    return num1 + num2;
}
// Hàm trừ
function subtract(a, b) {
    const num1 = toNumber(a);
    const num2 = toNumber(b);
    if (num1 === undefined || num2 === undefined) {
        return "Dữ liệu không hợp lệ!";
    }
    return num1 - num2;
}
// Hàm nhân
function multiply(a, b) {
    const num1 = toNumber(a);
    const num2 = toNumber(b);
    if (num1 === undefined || num2 === undefined) {
        return "Dữ liệu không hợp lệ!";
    }
    return num1 * num2;
}
// Hàm chia
function divide(a, b) {
    const num1 = toNumber(a);
    const num2 = toNumber(b);
    if (num1 === undefined || num2 === undefined || num2 === 0) {
        return "Dữ liệu không hợp lệ!";
    }
    return num1 / num2;
}
// Gọi thử
alert("Cộng: " + add("10", 5)); // 15
alert("Trừ: " + subtract(20, "5")); // 15
alert("Nhân: " + multiply("3", "7")); // 21
alert("Chia: " + divide(10, "2")); // 5
alert("Chia lỗi: " + divide("abc", 2)); // Dữ liệu không hợp lệ!
//# sourceMappingURL=bai8.js.map