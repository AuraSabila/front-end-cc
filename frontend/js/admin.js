// ==========================
// PROTEKSI ROLE ADMIN
// ==========================
const role = localStorage.getItem("role");
if (role !== "admin") {
  alert("Akses ditolak!");
  window.location.href = "login.html";
}

// ==========================
// LOAD BOOKING ADMIN
// ==========================
function loadBookingAdmin() {
  const table = document.getElementById("adminBookingTable");
  table.innerHTML = "";

  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  if (bookings.length === 0) {
    table.innerHTML = `
      <tr>
        <td colspan="5" style="text-align:center;">Belum ada booking</td>
      </tr>
    `;
    return;
  }

  bookings.forEach((b, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${b.user ?? "-"}</td>
      <td>${b.servis}</td>
      <td>${b.tanggal}</td>
      <td>
        <select onchange="ubahStatus(${index}, this.value)">
          <option ${b.status === "Menunggu" ? "selected" : ""}>Menunggu</option>
          <option ${b.status === "Diproses" ? "selected" : ""}>Diproses</option>
          <option ${b.status === "Selesai" ? "selected" : ""}>Selesai</option>
        </select>
      </td>
    `;

    table.appendChild(tr);
  });
}

// ==========================
// UBAH STATUS
// ==========================
function ubahStatus(index, statusBaru) {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings[index].status = statusBaru;
  localStorage.setItem("bookings", JSON.stringify(bookings));
  loadBookingAdmin();
}

// ==========================
loadBookingAdmin();
