let student = {
  name: "Nguyễn Văn A",
  age: 20,
  address: "Hà Nội",
  phone: "0123456789",
};
let newStudent = {
  name: "Trần Văn B",
  age: 22,
  address: "TP Hồ Chí Minh",
  phone: "0987654321",
};
let students = [];
students.push(student);
students.push(newStudent);
console.log("Tên:", students[1].name);
console.log("Tuổi:", students[1].age);
console.log("Địa chỉ:", students[1].address);
console.log("Số điện thoại:", students[1].phone);
