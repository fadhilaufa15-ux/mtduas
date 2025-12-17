function hitungDerajat() {
  const V = document.getElementById("simpul").value;
  const E = document.getElementById("sisi").value;
  const hasil = document.getElementById("hasilKalkulator");

  if (V === "" || E === "") {
    hasil.innerHTML = "<span style='color:red'>Mohon isi semua data!</span>";
    return;
  }

  const totalDerajat = 2 * E;

  hasil.innerHTML = `
    Jumlah Simpul (V): <b>${V}</b><br>
    Jumlah Sisi (E): <b>${E}</b><br>
    <b>Total Derajat = 2 × E = ${totalDerajat}</b>
  `;
}

function hitungGraf() {
  const output = document.getElementById("output");

  let M = [
    [Number(a11.value)||0, Number(a12.value)||0, Number(a13.value)||0],
    [Number(a21.value)||0, Number(a22.value)||0, Number(a23.value)||0],
    [Number(a31.value)||0, Number(a32.value)||0, Number(a33.value)||0]
  ];

  let d = [0,0,0];
  for(let i=0;i<3;i++){
    for(let j=0;j<3;j++){
      d[i]+=M[i][j];
    }
  }

  let sisi = 0;
  for(let i=0;i<3;i++){
    for(let j=i;j<3;j++){
      sisi += M[i][j];
    }
  }

  let ganjil = d.filter(x=>x%2!==0).length;
  let euler = ganjil===0 ? "Sirkuit Euler" :
              ganjil===2 ? "Lintasan Euler" :
              "Bukan Graf Euler";

  let terhubung = d.every(x=>x>0);

  output.innerHTML = `
    <b>Jumlah Sisi:</b> ${sisi}<br>
    <b>Derajat:</b> V1=${d[0]}, V2=${d[1]}, V3=${d[2]}<br><br>
    <b>EULER:</b> ${euler}<br>
    <b>KONEKTIVITAS:</b> ${terhubung ? "Graf Terhubung" : "Graf Tidak Terhubung"}
  `;
}
