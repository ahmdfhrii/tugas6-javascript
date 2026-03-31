//controller.js
import data from './data.js';

//LIHAT DATA
const lihatData = () => {
    console.log("=== DATA USER ===");

    data.map((item, index) => {
        console.log(
            `${index + 1}. Nama: ${item.nama}, Umur: ${item.umur}, Alamat: ${item.alamat}, Email: ${item.email}`
        );
    });
};

//TAMBAH DATA
const tambahData = () => {
    data.push(
        { nama: "Kevin", umur: 26, alamat: "Bali", email: "kevin@gmail.com" },
        { nama: "Lina", umur: 19, alamat: "Yogyakarta", email: "lina@gmail.com" }
    );

    console.log("Data berhasil ditambahkan!");
};

//HAPUS DATA
const hapusData = (index) => {
    data.splice(index, 1);
    console.log("Data berhasil dihapus!");
};

//TEST
lihatData();

tambahData();

lihatData();

hapusData(0);

lihatData();