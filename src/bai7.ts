// Khai báo chuỗi, gán giá trị chắc chắn
let input: string = "banana";

// Hàm loại bỏ ký tự trùng
function removeMiddleChar(str: string): string {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (!result.includes(str[i])) {
      result += str[i];
    }
  }
  return result;
}

// Gọi hàm và in kết quả
let outPut: string = removeMiddleChar(input);
alert("Chuỗi sau khi lọc: " + outPut);
