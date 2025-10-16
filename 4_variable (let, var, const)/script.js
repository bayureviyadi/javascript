// 1. variable dengan let
let nama = "ucup surucup";
// tampilkan
console.log(nama);
// merubah isi data
nama = "otong surotong";
console.log(nama);


// 2. variable dengan var
var namaDepan = "ucup";
console.log(namaDepan);
// merubah isi data
namaDepan = "otong";
console.log(namaDepan);

// kelakuan dari let
let namaBelakang = "Surucup";
{
    let namaBelakang = "Surotong";
    console.log(namaBelakang);
}
console.log(namaBelakang);

// kelakuan dari var
var namaTengah = "Keren";
{
    var namaTengah = "Ganteng";
    console.log(namaTengah);
}
console.log(namaTengah);

// 3. const
const TTL = "26 November 2000";
console.log(TTL);