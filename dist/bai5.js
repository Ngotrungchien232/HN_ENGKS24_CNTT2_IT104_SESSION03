"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// khai bao bien
let firstName = "john";
let lastName = "doe";
// ham viet hoa chu cai dau tien khi noi chuoi
function capitalize(word) {
    if (word.length === 0) {
        return "";
    }
    return word.charAt(0).toUpperCase() + word.slice(1);
}
// kiem tra va viet hoa chu dau
firstName = capitalize(firstName);
lastName = capitalize(lastName);
// ghep thanh full name
let fullNam = firstName + " " + lastName;
// hien thi ra man hinh
alert("ho va ten: " + fullNam);
//# sourceMappingURL=bai5.js.map