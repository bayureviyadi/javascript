// 1. escaping string (\' \" \\ \n \r \t \b \f)
let data1 = 'ucup berkata "apa kabar dunia"';
console.log(data1);
let data2 = "otong berkata \"tetep asyik\"";
console.log(data2);
let data3 = "ucup berjalan-jalan di tepi pantai, \nkereeen";
console.log(data3);

// Literal
let namaDepan = "Otong";
let namaBelakang = "Surotong";
let umur = 7;
let biodata = `${namaDepan} ${namaBelakang} dengan umur ${umur} tahun`;
console.log(biodata);