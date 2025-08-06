// khai bao 3 bien voi kieu du lieu cu the
let username: string = "ngo trung chien";
let age: number = 20;
let job: string = "sinh vien";

// ham nhap 3 tham so va in ra man hinh

function printInfo(name: string, age: number, job: string) {
  alert("ten: " + name), alert("tuoi: " + age), alert("nghe nghiep: " + job);
}

// goi ham sau khi da nhap
printInfo(username, age, job);
