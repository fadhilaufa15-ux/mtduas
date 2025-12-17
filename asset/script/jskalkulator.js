

  function hitungDerajat() {
    const V = document.getElementById("simpul").value;
    const E = document.getElementById("sisi").value;
    const hasil = document.getElementById("hasilKalkulator");

    if (V === "" || E === "") {
      hasil.textContent = "Mohon isi semua data!";
      hasil.style.color = "red";
      return;
    }

    const totalDerajat = 2 * E;

    hasil.innerHTML = `
      Jumlah Simpul (V): <b>${V}</b><br>
      Jumlah Sisi (E): <b>${E}</b><br>
      <b>Total Derajat = 2 × E = ${totalDerajat}</b>
    `;
    hasil.style.color = "#22c55e";
  }

  