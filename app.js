// Mengubah format tanggal ke bahasa Indonesia
function formatTanggal(dt) {
  const hari = dt.toLocaleDateString("id-ID", { weekday: "long" });
  const tanggal = dt.getDate();
  const bulan = dt.toLocaleDateString("id-ID", { month: "long" });
  const tahun = dt.getFullYear();
  const jam = dt.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

  return `${hari}, ${tanggal} ${bulan} ${tahun} - ${jam}`;
}

// Fungsi menambah task baru
function addTask() {
  // Ambil nilai input
  const text = document.getElementById("taskInput").value.trim();
  const timeValue = document.getElementById("timeInput").value;

  // Validasi
  if (!text || !timeValue) {
    alert("Isi tugas dan waktu terlebih dahulu!");
    return;
  }

  // Ubah waktu ke format Indonesia
  const dateObj = new Date(timeValue);
  const formattedTime = formatTanggal(dateObj);

  // Buat elemen task
  const task = document.createElement("div");
  task.className = "task";
  task.innerHTML = `
    <input type="checkbox" class="selectTask">
    <div class="task-content">
      <strong>${text}</strong>
      <span class="task-time">${formattedTime}</span>
    </div>
  `;

  // Masukkan ke kolom To Do
  document.getElementById("todo").appendChild(task);

  // Reset input
  document.getElementById("taskInput").value = "";
  document.getElementById("timeInput").value = "";
}

// Fungsi memindahkan task
function moveSelected(status) {
  const tasks = document.querySelectorAll(".selectTask:checked");

  if (tasks.length === 0) {
    alert("Pilih task dulu!");
    return;
  }

  tasks.forEach(cb => {
    const task = cb.parentElement;
    cb.checked = false;

    if (status === "proses") {
      task.className = "task proses";
      document.getElementById("proses").appendChild(task);
    }
    else if (status === "selesai") {
      task.className = "task selesai";
      document.getElementById("selesai").appendChild(task);
    }
    else {
      task.className = "task deleted";
      document.getElementById("deleted").appendChild(task);
    }
  });
}
