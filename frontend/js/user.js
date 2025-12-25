// PROTEKSI ROLE USER
const role = localStorage.getItem("role");
if (role !== "user") {
  alert("Akses ditolak!");
  window.location.href = "login.html";
}

function buatBooking() {
  const date = document.getElementById("bookingDate").value;
  const service = document.getElementById("serviceType").value;

  if (!date) {
    alert("Tanggal harus diisi");
    return;
  }

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

 const username = localStorage.getItem("username");

bookings.push({
  user: username,
  tanggal: date,
  servis: service,
  status: "Menunggu"
});

  localStorage.setItem("bookings", JSON.stringify(bookings));
  tampilkanBooking();
}

function tampilkanBooking() {
  const list = document.getElementById("myBooking");
  list.innerHTML = "";

  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookings.forEach(b => {
    const li = document.createElement("li");
    li.textContent = `${b.tanggal} - ${b.servis} (${b.status})`;
    list.appendChild(li);
  });
}

tampilkanBooking();
