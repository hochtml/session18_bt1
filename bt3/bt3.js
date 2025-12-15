let students = [
  {
    name: "Nguyễn Văn A",
    age: 20,
    address: "Hà Nội",
    phone: "0123456789",
    score: 8.5,
  },
  {
    name: "Trần Văn B",
    age: 22,
    address: "TP Hồ Chí Minh",
    phone: "0987654321",
    score: 9.2,
  },
  {
    name: "Lê Văn C",
    age: 21,
    address: "Đà Nẵng",
    phone: "0111222333",
    score: 7.8,
  },
];
let topStudent = students[0];

for (let i = 1; i < students.length; i++) {
  if (students[i].score > topStudent.score) {
    topStudent = students[i];
  }
}

console.log("Học sinh có điểm cao nhất:");
console.log(topStudent);
