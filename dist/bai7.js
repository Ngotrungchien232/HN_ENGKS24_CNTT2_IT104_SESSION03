"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Khai báo chuỗi, gán giá trị chắc chắn
let input = "banana";
// Hàm loại bỏ ký tự trùng
function removeMiddleChar(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        if (!result.includes(str[i])) {
            result += str[i];
        }
    }
    return result;
}
// Gọi hàm và in kết quả
let outPut = removeMiddleChar(input);
alert("Chuỗi sau khi lọc: " + outPut);
//# sourceMappingURL=bai7.js.map