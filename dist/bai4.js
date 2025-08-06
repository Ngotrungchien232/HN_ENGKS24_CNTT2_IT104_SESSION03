"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// khai bao hai bien
let strNumber = "2"; // kieu string
let numNumber = 2; // kieu number
// so sanh long
let looseCompare = Number(strNumber) == numNumber;
// so sanh chat
let strictCompare = Number(strNumber) === numNumber;
// hien thi ket qua
alert("Kết quả so sánh == : " + looseCompare); // true
alert("Kết quả so sánh === : " + strictCompare); // false
//# sourceMappingURL=bai4.js.map