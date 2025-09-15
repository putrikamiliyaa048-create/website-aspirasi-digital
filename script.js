// Animasi sederhana saat halaman dibuka
window.onload = function() {
  console.log("Website Aspirasi Mahasiswa siap digunakan ✨");
};
function openForm() {
  document.getElementById("dynamic-content").innerHTML = `
    <h2>Form Aspirasi</h2>
    <p>Fitur ini akan segera aktif 🚀</p>
  `;
}

function lihatAspirasi() {
  let password = prompt("Masukkan password untuk melihat aspirasi:");

  // Ganti "bem2025" dengan password yang kamu tentukan sendiri
  if (password === "bem2025") {
    document.getElementById("dynamic-content").innerHTML = `
      <h2>Daftar Aspirasi</h2>
      <ul>
        <li>📌 Lebih banyak ruang diskusi mahasiswa</li>
        <li>📌 Perbaikan fasilitas perpustakaan</li>
        <li>📌 Program pengembangan soft skill</li>
      </ul>
    `;
  } else {
    alert("❌ Password salah! Akses ditolak.");
  }
}

function lihatStatistik() {
  document.getElementById("dynamic-content").innerHTML = `
    <h2>Statistik Aspirasi</h2>
    <p>Data akan muncul di sini 📊</p>
  `;
}

function hubungiAdmin() {
  document.getElementById("dynamic-content").innerHTML = `
    <h2>Hubungi Admin</h2>
    <p>Email: admin@aspirasi.ac.id</p>
  `;
}

// Simpan aspirasi ke localStorage
function saveAspirasi(aspirasi) {
  let data = JSON.parse(localStorage.getItem("aspirasiList")) || [];
  data.push(aspirasi);
  localStorage.setItem("aspirasiList", JSON.stringify(data));
}

// Buka Form Aspirasi
function openForm() {
  document.getElementById("dynamic-content").innerHTML = `
    <h2>Form Aspirasi</h2>
    <form id="aspirasiForm">
      <label>Judul:</label><br>
      <input type="text" id="judul" required><br><br>
      
      <label>Kategori:</label><br>
      <select id="kategori">
        <option value="Akademik">Akademik</option>
        <option value="Fasilitas">Fasilitas</option>
        <option value="Kegiatan">Kegiatan</option>
        <option value="Lainnya">Lainnya</option>
      </select><br><br>
      
      <label>Deskripsi:</label><br>
      <textarea id="deskripsi" rows="4" required></textarea><br><br>
      
      <label>
        <input type="checkbox" id="anonim"> Kirim sebagai anonim
      </label><br><br>
      
      <button type="submit">Kirim Aspirasi</button>
    </form>
  `;

  document.getElementById("aspirasiForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let aspirasi = {
      judul: document.getElementById("judul").value,
      kategori: document.getElementById("kategori").value,
      deskripsi: document.getElementById("deskripsi").value,
      anonim: document.getElementById("anonim").checked ? "Anonim" : "Mahasiswa"
    };

    saveAspirasi(aspirasi);
    alert("✅ Aspirasi berhasil dikirim!");
    document.getElementById("aspirasiForm").reset();
  });
}

// Lihat Aspirasi dengan password
// LIHAT ASPIRASI (versi gemes)
function lihatAspirasi() {
  document.getElementById("dynamic-content").innerHTML = `
    <div id="aspirasiPasswordModal" class="password-modal">
      <div id="aspirasiPasswordBox" class="password-box gemes-box">
        <h3>🔐 Masuk ke Aspirasi</h3>
        <p style="font-size:14px; color:#666; margin-bottom:12px;">Yuk masuk dengan kunci rahasia ✨</p>
        <input type="password" id="aspirasiPasswordInput" placeholder="Ketik password di sini..." class="input-gemes"/>
        <div style="margin-top:15px;">
          <button id="aspirasiPasswordEnterBtn" class="btn-gemes">🚀 Masuk</button>
          <button id="aspirasiPasswordCancelBtn" class="btn-cancel">❌ Batal</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("aspirasiPasswordEnterBtn").addEventListener("click", checkAspirasiPassword);
  document.getElementById("aspirasiPasswordCancelBtn").addEventListener("click", () => renderHome());
}

function checkAspirasiPassword() {
  const password = document.getElementById("aspirasiPasswordInput").value.trim();
  const correct = "aspirasi2025"; // ganti password sesuai keinginan

  if (password === correct) {
    document.getElementById("aspirasiPasswordModal").remove();
    renderAspirasiList();
  } else {
    const box = document.getElementById("aspirasiPasswordBox");
    box.classList.add("shake");
    setTimeout(() => {
      box.classList.remove("shake");
      renderHome();
    }, 800);
  }
}

function renderAspirasiList() {
  let aspirasiList = JSON.parse(localStorage.getItem("aspirasiList")) || [];

  let aspirasiHTML = aspirasiList.map((item, index) => `
    <div class="aspirasi-card">
      <h4>💡 ${item.judul || "Tanpa Judul"}</h4>
      <p><b>Kategori:</b> ${item.kategori || "-"}</p>
      <p>${item.deskripsi || "(tidak ada deskripsi)"}</p>
      <small style="color:#888;">🕒 ${item.waktu}</small>
    </div>
  `).join("");

  if (!aspirasiHTML) {
    aspirasiHTML = `<p style="text-align:center; color:#888;">Belum ada aspirasi masuk 🌸</p>`;
  }

  document.getElementById("dynamic-content").innerHTML = `
    <h2 style="text-align:center; color:#ff66a3;">📋 Aspirasi Mahasiswa</h2>
    <div style="text-align:center; margin:10px 0;">
      <label>🔎 Urutkan: </label>
      <select id="sortAspirasi" class="input-gemes" style="max-width:200px;">
        <option value="newest">Terbaru</option>
        <option value="oldest">Terlama</option>
        <option value="az">A–Z</option>
        <option value="za">Z–A</option>
      </select>
    </div>
    <div id="aspirasiList" class="aspirasi-list">
      ${aspirasiHTML}
    </div>
  `;

  document.getElementById("sortAspirasi").addEventListener("change", function() {
    sortAspirasi(this.value);
  });
}

function sortAspirasi(order) {
  let aspirasiList = JSON.parse(localStorage.getItem("aspirasiList")) || [];
  
  if (order === "newest") {
    aspirasiList.sort((a,b) => new Date(b.waktu) - new Date(a.waktu));
  } else if (order === "oldest") {
    aspirasiList.sort((a,b) => new Date(a.waktu) - new Date(b.waktu));
  } else if (order === "az") {
    aspirasiList.sort((a,b) => (a.judul || "").localeCompare(b.judul || ""));
  } else if (order === "za") {
    aspirasiList.sort((a,b) => (b.judul || "").localeCompare(a.judul || ""));
  }

  localStorage.setItem("aspirasiList", JSON.stringify(aspirasiList));
  renderAspirasiList();
}

function lihatStatistik() {
  document.getElementById("dynamic-content").innerHTML = `
    <h2>Statistik Aspirasi</h2>
    <p>Data akan muncul di sini 📊</p>
  `;
}

function hubungiAdmin() {
  document.getElementById("dynamic-content").innerHTML = `
    <h2>Hubungi Admin</h2>
    <p>Email: admin@aspirasi.ac.id</p>
  `;
}

function openForm() {
  document.getElementById("dynamic-content").innerHTML = `
    <h2 style="text-align:center; color:var(--primary); margin-bottom:20px;">💡 Ajukan Aspirasi Kamu</h2>
    <form id="aspirasiForm">
      <label>Judul Aspirasi</label>
      <input type="text" id="judul" placeholder="Contoh: Perbaikan ruang kelas" required>
      
      <label>Kategori</label>
      <select id="kategori">
        <option value="Akademik">📘 Akademik</option>
        <option value="Fasilitas">🏫 Fasilitas</option>
        <option value="Kegiatan">🎉 Kegiatan</option>
        <option value="Lainnya">✨ Lainnya</option>
      </select>
      
      <label>Deskripsi</label>
      <textarea id="deskripsi" rows="4" placeholder="Tulis aspirasi kamu dengan jelas..." required></textarea>
      
      <label>
        <input type="checkbox" id="anonim"> Kirim sebagai Anonim 🙈
      </label>
      
      <button type="submit">🚀 Kirim Aspirasi</button>
    </form>
  `;

  document.getElementById("aspirasiForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let aspirasi = {
      judul: document.getElementById("judul").value,
      kategori: document.getElementById("kategori").value,
      deskripsi: document.getElementById("deskripsi").value,
      anonim: document.getElementById("anonim").checked ? "Anonim" : "Mahasiswa"
    };

    let data = JSON.parse(localStorage.getItem("aspirasiList")) || [];
    data.push(aspirasi);
    localStorage.setItem("aspirasiList", JSON.stringify(data));

    alert("✨ Aspirasi kamu sudah tersimpan, terima kasih!");
    document.getElementById("aspirasiForm").reset();
  });
}

// renderHome: kembalikan ke tampilan utama (kosongkan dynamic-content atau render home singkat)
function renderHome() {
  // Kalau halaman utama memiliki konten statis di HTML, cukup bersihkan dynamic-content
  document.getElementById("dynamic-content").innerHTML = "";
  // opsional: scroll ke atas
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Lihat Aspirasi -> tampilkan modal password
function lihatAspirasi() {
  document.getElementById("dynamic-content").innerHTML = `
    <div id="passwordModal" class="password-modal">
      <div id="passwordBox" class="password-box">
        <h3>🔐 Masukkan Password</h3>
        <input type="password" id="passwordInput" placeholder="Ketik password..." />
        <div style="margin-top:12px;">
          <button id="passwordEnterBtn">Masuk</button>
          <button id="passwordCancelBtn" style="margin-left:8px;background:#eee;color:#333;">Batal</button>
        </div>
        <p id="passwordNote" style="font-size:13px;color:#666;margin-top:10px;">(Hanya untuk admin/monitoring)</p>
      </div>
    </div>
  `;

  // event listeners untuk tombol
  document.getElementById("passwordEnterBtn").addEventListener("click", checkPassword);
  document.getElementById("passwordCancelBtn").addEventListener("click", function() {
    // tutup modal & kembali ke home
    renderHome();
  });

  // juga biar Enter pada input memicu check
  document.getElementById("passwordInput").addEventListener("keydown", function(e) {
    if (e.key === "Enter") checkPassword();
  });
}

// cek password
function checkPassword() {
  const password = document.getElementById("passwordInput").value.trim();
  const correct = "bem2025"; // ganti sesuai password yang kamu pakai

  if (password === correct) {
    // sukses: hilangkan modal dan load aspirasi
    // hapus modal
    document.getElementById("passwordModal").remove();
    loadAspirasi("desc"); // tampilkan daftar aspirasi (default terbaru)
  } else {
    // salah: beri efek shake, tampilkan pesan singkat, lalu kembali ke home
    const box = document.getElementById("passwordBox");
    box.classList.add("shake");
    // pesan pendek
    const note = document.getElementById("passwordNote");
    note.textContent = "Password salah — kembali ke tampilan utama.";
    note.style.color = "#c53030";

    // setelah 800ms hapus modal dan render home
    setTimeout(() => {
      box.classList.remove("shake");
      renderHome();
    }, 800);
  }
}


// Check Password
function checkPassword() {
  let password = document.getElementById("passwordInput").value;
  if (password === "bem2025") {
    loadAspirasi("desc"); // default terbaru
    document.getElementById("passwordModal").style.display = "none";
  } else {
    alert("❌ Password salah!");
  }
}

// Load & Sort Aspirasi
function loadAspirasi(order) {
  let data = JSON.parse(localStorage.getItem("aspirasiList")) || [];
  
  if (order === "asc") {
    data = data; // urut lama ke baru
  } else if (order === "desc") {
    data = data.reverse(); // urut baru ke lama
  } else if (order === "kategori") {
    data = data.sort((a, b) => a.kategori.localeCompare(b.kategori));
  }

  let content = `
    <h2 style="text-align:center; color:var(--primary);">📖 Daftar Aspirasi</h2>
    <div id="filterBar">
      <label>Urutkan:</label>
      <select onchange="loadAspirasi(this.value)">
        <option value="desc">Terbaru</option>
        <option value="asc">Terlama</option>
        <option value="kategori">Kategori</option>
      </select>
    </div>
  `;

  if (data.length === 0) {
    content += `<p style="text-align:center;">📭 Belum ada aspirasi</p>`;
  } else {
    data.forEach(asp => {
      let emoji = "✨";
      if (asp.kategori === "Akademik") emoji = "📘";
      if (asp.kategori === "Fasilitas") emoji = "🏫";
      if (asp.kategori === "Kegiatan") emoji = "🎉";

      content += `
        <div class="aspirasi-card">
          <h4>${emoji} ${asp.judul}</h4>
          <p><b>Kategori:</b> ${asp.kategori}</p>
          <p>${asp.deskripsi}</p>
          <p style="font-size:13px; color:gray;"><i>Dikirim oleh: ${asp.anonim}</i></p>
        </div>
      `;
    });
  }

  document.getElementById("dynamic-content").innerHTML = content;
}

  function lihatStatistik() {
  document.getElementById("dynamic-content").innerHTML = `
    <h2 style="color:#d63384; text-align:center; margin-bottom: 10px; font-weight:700;">
      📊 Statistik Aspirasi
    </h2>
    <div style="width:100%; max-width:500px; height:280px; margin:auto;">
      <canvas id="aspirasiChart"></canvas>
    </div>
  `;

  let aspirasi = JSON.parse(localStorage.getItem("aspirasiList")) || [];

  if (aspirasi.length === 0) {
    document.getElementById("dynamic-content").innerHTML += "<p style='text-align:center;'>Belum ada data aspirasi 😊</p>";
    return;
  }

  // Hitung jumlah berdasarkan kategori
  let kategori = {};
  aspirasi.forEach(item => {
    let key = item.kategori || "Lainnya";
    kategori[key] = (kategori[key] || 0) + 1;
  });

  let labels = Object.keys(kategori);
  let values = Object.values(kategori);
  let total = values.reduce((a, b) => a + b, 0);

  let ctx = document.getElementById('aspirasiChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Jumlah Aspirasi',
        data: values,
        backgroundColor: ['#74c0fc','#a9e34b','#ffd43b','#ff6b6b','#9775fa'],
        borderRadius: 6,
        barPercentage: 0.5,
        categoryPercentage: 0.6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context) {
              let value = context.raw;
              let percent = ((value / total) * 100).toFixed(1) + "%";
              return `${value} aspirasi (${percent})`;
            }
          }
        },
        datalabels: {
          anchor: 'end',
          align: 'end',
          offset: -20,   // kasih jarak biar gak nabrak tooltip
          formatter: function(value) {
            let percent = ((value / total) * 100).toFixed(1);
            return percent + "%";
          },
          color: '#000',
          font: {
            weight: '600',
            size: 11
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1,
            font: { size: 11 }
          },
          grid: { drawBorder: false }
        },
        x: {
          ticks: { font: { size: 11 } },
          grid: { display: false }
        }
      }
    },
    plugins: [ChartDataLabels]
  });
}

// HUBUNGI ADMIN
// HUBUNGI ADMIN (versi gemes)
function hubungiAdmin() {
  document.getElementById("dynamic-content").innerHTML = `
    <div id="adminPasswordModal" class="password-modal">
      <div id="adminPasswordBox" class="password-box gemes-box">
        <h3>🔐 Masuk ke Ruang Admin</h3>
        <p style="font-size:14px; color:#666; margin-bottom:12px;">Akses hanya untukmu yang punya kunci rahasia ✨</p>
        <input type="password" id="adminPasswordInput" placeholder="Ketik password di sini..." class="input-gemes"/>
        <div style="margin-top:15px;">
          <button id="adminPasswordEnterBtn" class="btn-gemes">🚀 Masuk</button>
          <button id="adminPasswordCancelBtn" class="btn-cancel">❌ Batal</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("adminPasswordEnterBtn").addEventListener("click", checkAdminPassword);
  document.getElementById("adminPasswordCancelBtn").addEventListener("click", () => renderHome());
}

function checkAdminPassword() {
  const password = document.getElementById("adminPasswordInput").value.trim();
  const correct = "admin2025"; // ganti password sesuai keinginan

  if (password === correct) {
    document.getElementById("adminPasswordModal").remove();
    renderAdminForm();
  } else {
    const box = document.getElementById("adminPasswordBox");
    box.classList.add("shake");
    setTimeout(() => {
      box.classList.remove("shake");
      renderHome();
    }, 800);
  }
}

function renderAdminForm() {
  document.getElementById("dynamic-content").innerHTML = `
    <h2 style="color:#ff66a3; text-align:center; margin-bottom:15px;">💌 Kirim Pesan Rahasia ke Admin</h2>
    <form id="adminForm" class="form-gemes">
      <label>🌸 Nama (opsional):</label>
      <input type="text" id="adminNama" placeholder="Boleh kosong kok ✨" class="input-gemes"/>

      <label>📩 Pesan Pribadi:</label>
      <textarea id="adminPesan" rows="4" placeholder="Tulis pesanmu di sini..." class="input-gemes"></textarea>

      <button type="submit" class="btn-gemes">📨 Kirim Pesan</button>
    </form>
  `;

  document.getElementById("adminForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("adminNama").value.trim() || "Anonim";
    let pesan = document.getElementById("adminPesan").value.trim();

    if (!pesan) {
      alert("Pesan tidak boleh kosong ya 🌼");
      return;
    }

    let adminPesanList = JSON.parse(localStorage.getItem("adminPesanList")) || [];
    adminPesanList.push({ nama, pesan, waktu: new Date().toLocaleString() });
    localStorage.setItem("adminPesanList", JSON.stringify(adminPesanList));

    document.getElementById("dynamic-content").innerHTML = `
      <div class="notif-gemes">
        <h3>✨ Yay! Pesanmu terkirim ✨</h3>
        <p>Admin akan segera membacanya 💖</p>
        <button onclick="renderHome()" class="btn-gemes">🏡 Kembali</button>
      </div>
    `;
  });
}

