// khai bao bien
let firstName: string = "john";
let lastName: string = "doe";

// ham viet hoa chu cai dau tien khi noi chuoi
function capitalize(word: string): string {
  if (word.length === 0) {
    return "";
  }
  return word.charAt(0).toUpperCase() + word.slice(1);
}

// kiem tra va viet hoa chu dau
firstName = capitalize(firstName);
lastName = capitalize(lastName);

// ghep thanh full name
let fullNam: string = firstName + " " + lastName;

// hien thi ra man hinh
alert("ho va ten: " + fullNam);
