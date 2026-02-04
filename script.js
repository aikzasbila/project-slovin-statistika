function hitungSlovin() {
    let N = document.getElementById("populasi").value;
    let e = document.getElementById("error").value;

    if (N === "" || N <= 0) {
        alert("Masukkan jumlah populasi yang valid!");
        return;
    }

    let n = N / (1 + N * (e ** 2));

    document.getElementById("hasil").innerText =
        "Jumlah sampel (n) = " + Math.round(n);
}
