<script>
function hitungSekarang() {
    var followers = document.getElementById('fol').value;
    var interaksi = document.getElementById('like').value;
    var display = document.getElementById('hasilFinal');

    if (followers > 0) {
        var er = (interaksi / followers) * 100;
        var kategori = "";
        var saran = "";
        var warna = "";
        var ikon = "";

        if (er < 1) {
            kategori = "RENDAH (Low Engagement)";
            saran = "Akun ini mungkin memiliki banyak 'ghost followers' atau konten kurang relevan. Disarankan memperbaiki kualitas visual dan interaksi di kolom komentar.";
            warna = "#e74c3c";
            ikon = "⚠️";
        } else if (er >= 1 && er <= 3) {
            kategori = "RATA-RATA (Good)";
            saran = "Performa cukup stabil. Bagus untuk kampanye brand awareness. Pertahankan konsistensi jadwal posting.";
            warna = "#2ecc71";
            ikon = "✅";
        } else if (er > 3 && er <= 6) {
            kategori = "TINGGI (High Engagement)";
            saran = "Sangat potensial! Audiens sangat aktif. Cocok untuk kolaborasi produk atau promosi langsung.";
            warna = "#3498db";
            ikon = "🔥";
        } else {
            kategori = "SANGAT TINGGI (Viral/Power User)";
            saran = "Luar biasa! Akun memiliki loyalitas audiens yang sangat kuat. Strategi konten sangat efektif.";
            warna = "#9b59b6";
            ikon = "🚀";
        }

        display.innerHTML = `
            <div style="border: 2px solid ${warna}; padding: 15px; border-radius: 10px; background-color: ${warna}10;">
                <p style="font-size: 18px; color: ${warna}; margin: 0;">${ikon} Engagement: <strong>${er.toFixed(2)}%</strong></p>
                <hr style="border: 0; border-top: 1px solid ${warna}; margin: 10px 0;">
                <p style="margin: 5px 0;"><strong>Status:</strong> ${kategori}</p>
                <p style="font-size: 13px; color: #444; line-height: 1.5;"><strong>Rekomendasi:</strong> ${saran}</p>
            </div>
        `;
    } else {
        alert("Mohon masukkan jumlah followers.");
    }
}
</script>