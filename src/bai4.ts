// khai bao hai bien
let strNumber: string = "2"; // kieu string
let numNumber: number = 2; // kieu number

// so sanh long
let looseCompare = Number(strNumber) == numNumber;

// so sanh chat
let strictCompare = Number(strNumber) === numNumber;

// hien thi ket qua
alert("Kết quả so sánh == : " + looseCompare); // true
alert("Kết quả so sánh === : " + strictCompare); // false
