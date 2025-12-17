let angka1, angka2, operator, hasilBenar;

function buatSoal() {
    // angka untuk soal
    angka1 = Math.floor(Math.random() * 10) + 1;
    angka2 = Math.floor(Math.random() * 10) + 1;

    // Pilih operator acak
    const ops = ["+", "-", "×", "÷"];
    operator = ops[Math.floor(Math.random() * ops.length)];

    // Hitung jawaban benar sesuai operator
    if (operator === "+") {
        hasilBenar = angka1 + angka2;
    } 
    else if (operator === "-") {
        hasilBenar = angka1 - angka2;
    } 
    else if (operator === "×") {
        hasilBenar = angka1 * angka2;
    } 
    else if (operator === "÷") {
        hasilBenar = Math.floor(Math.random() * 10) + 1;
        angka2 = Math.floor(Math.random() * 10) + 1;
        angka1 = hasilBenar * angka2; // otomatis dapat hasil bulat
    }

    // Tampilkan soal
    document.getElementById("soal").innerText =
        `Berapa hasil dari:  ${angka1} ${operator} ${angka2} ?`;

    // Reset input & hasil
    document.getElementById("jawaban").value = "";
    document.getElementById("hasil").innerText = "";
}

document.getElementById("cekBtn").addEventListener("click", function () {
    const jwbn = document.getElementById("jawaban").value;
    const hasil = document.getElementById("hasil");

    if (jwbn === "") {
        hasil.innerText = "Isi dulu jawabannya!";
        hasil.style.color = "red";
        return;
    }

    // Cek jawaban
    if (parseInt(jwbn) === hasilBenar) {
        hasil.innerText = " Hebat! Jawaban kamu benar!";
        hasil.style.color = "green";
    } else {
        hasil.innerText = ` Salah! Jawaban yang benar adalah: ${hasilBenar}`;
        hasil.style.color = "red";
    }
});

// Tombol soal baru
document.getElementById("soalBaruBtn").addEventListener("click", buatSoal);

// Muncul soal pertama
buatSoal();