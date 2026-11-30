function segitiga(alas, tinggi, sisiA, sisiB, sisiC) {
  const luas = 0.5 * alas * tinggi;
  const keliling = sisiA + sisiB + sisiC;
  return { luas, keliling };
}
function persegiPanjang(panjang, lebar) {
  const luas = panjang * lebar;
  const keliling = 2 * (panjang + lebar);
  return { luas, keliling };
}
function prisma(alasSegitiga, tinggiSegitiga, sisiA, sisiB, sisiC, tinggiPrisma) {
  const luasAlas = 0.5 * alasSegitiga * tinggiSegitiga;
  const kelilingAlas = sisiA + sisiB + sisiC;
  const luasPermukaan = 2 * luasAlas + kelilingAlas * tinggiPrisma;
  const volume = luasAlas * tinggiPrisma;
  return { luasAlas, kelilingAlas, luasPermukaan, volume };
}
function limas(panjang, lebar, tinggiLimas) {
  const luasAlas = panjang * lebar;
  const kelilingAlas = 2 * (panjang + lebar);

  const tinggiSisiPanjang = Math.sqrt(Math.pow(tinggiLimas, 2) + Math.pow(lebar / 2, 2));
  const tinggiSisiLebar = Math.sqrt(Math.pow(tinggiLimas, 2) + Math.pow(panjang / 2, 2));

  const luasSisiTegak =
    2 * (0.5 * panjang * tinggiSisiPanjang) +
    2 * (0.5 * lebar * tinggiSisiLebar);

  const luasPermukaan = luasAlas + luasSisiTegak;
  const volume = (1 / 3) * luasAlas * tinggiLimas;
  return { luasAlas, kelilingAlas, luasPermukaan, volume };
}
function segitigaSembarang(a, b, c) {
  const keliling = a + b + c;
  const s = keliling / 2;
  const luas = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  return { luas, keliling };
}

const hasilA = segitiga(6, 4, 5, 5, 6);
console.log("=== a. SEGITIGA ===");
console.log("Luas      :", hasilA.luas);
console.log("Keliling  :", hasilA.keliling);

const hasilB = persegiPanjang(10, 5);
console.log("\n=== b. PERSEGI PANJANG ===");
console.log("Luas      :", hasilB.luas);
console.log("Keliling  :", hasilB.keliling);

const hasilC = prisma(6, 4, 5, 5, 6, 10);
console.log("\n=== c. PRISMA SEGITIGA ===");
console.log("Luas Alas       :", hasilC.luasAlas);
console.log("Keliling Alas   :", hasilC.kelilingAlas);
console.log("Luas Permukaan  :", hasilC.luasPermukaan);
console.log("Volume          :", hasilC.volume);

const hasilD = limas(8, 6, 9);
console.log("\n=== d. LIMAS SEGI EMPAT ===");
console.log("Luas Alas       :", hasilD.luasAlas);
console.log("Keliling Alas   :", hasilD.kelilingAlas);
console.log("Luas Permukaan  :", hasilD.luasPermukaan.toFixed(2));
console.log("Volume          :", hasilD.volume);

const hasilE = segitigaSembarang(7, 8, 9);
console.log("\n=== e. SEGITIGA SEMBARANG ===");
console.log("Luas      :", hasilE.luas.toFixed(2));
console.log("Keliling  :", hasilE.keliling);