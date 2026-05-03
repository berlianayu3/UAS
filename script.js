AOS.init({ duration: 1000, once: true });

let jumlah = 1;
let hargaMenu = 0;
let cart = [];

//  POPUP 
function bukaPopup(nama, gambar, harga){
    document.getElementById("popup").style.display = "flex";
    document.getElementById("popupTitle").innerText = nama;
    document.getElementById("popupImg").src = gambar;

    jumlah = 1;
    document.getElementById("jumlah").innerText = jumlah;

    hargaMenu = harga;

    // reset pilihan
    document.querySelectorAll('input[name="level"]').forEach(el => el.checked = false);
    document.getElementById("catatan").value = "";
}

function tutupPopup(){
    document.getElementById("popup").style.display = "none";
}

//  QTY 
function tambah(){
    jumlah++;
    document.getElementById("jumlah").innerText = jumlah;
}

function kurang(){
    if(jumlah > 1){
        jumlah--;
        document.getElementById("jumlah").innerText = jumlah;
    }
}

//  TAMBAH KE KERANJANG 
function tambahKeKeranjang(){

    let nama = document.getElementById("popupTitle").innerText;
    let jumlahItem = jumlah;

    let level = document.querySelector('input[name="level"]:checked');
    level = level ? level.value : "-";

    let catatan = document.getElementById("catatan").value;

    let total = hargaMenu * jumlahItem;

    cart.push({
        nama,
        jumlah: jumlahItem,
        level,
        catatan,
        total
    });

    updateCartIcon();
    tutupPopup();

}

// ICON 
function updateCartIcon(){
    document.getElementById("cartCount").innerText = cart.length;
}

//  CHECKOUT WA 
function checkoutWA(){

    if(cart.length === 0){
        alert("Keranjang kosong!");
        return;
    }

    let pesan = "Halo, saya ingin pesan:%0A%0A";
    let totalSemua = 0;

    cart.forEach((item, i) => {
        pesan += `${i+1}. ${item.nama}%0A`;
        pesan += `Jumlah: ${item.jumlah}%0A`;
        pesan += `Level: ${item.level}%0A`;
        pesan += `Catatan: ${item.catatan}%0A`;
        pesan += `Total: Rp ${item.total}%0A%0A`;

        totalSemua += item.total;
    });

    pesan += `TOTAL SEMUA: Rp ${totalSemua}`;

    let noWA = "6289601839235";
    let link = `https://wa.me/${noWA}?text=${pesan}`;

    window.location.href = link;
}