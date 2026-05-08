let mathScore = Number(prompt("Nhập điểm Toán : "));
let physicsScore = Number(prompt("Nhập điểm Lý : "));
let chemistryScrore = Number(prompt("Nhập điểm Hóa : "));
let average = (mathScore + physicsScore + chemistryScrore)/3;
// average.toFixed(2);
alert("Điểm trung bình là : " + average.toFixed(2));