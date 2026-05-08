function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

const chatBox = document.getElementById("chatBox");

function tambahPesan(text, className) {
  const div = document.createElement("div");
  div.className = `message ${className}`;
  div.innerText = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Memungkinkan pengiriman pesan dengan menekan tombol Enter
document.getElementById("input").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    kirim();
  }
});

async function kirim() {
  const input = document.getElementById("input");
  const type = document.getElementById("type").value;
  const message = input.value;

  if (!message) return;

  tambahPesan(message, "user");
  input.value = ""; // Langsung kosongkan input setelah dikirim

  const loading = document.createElement("div");
  loading.className = "message bot";
  loading.innerText = "AI sedang mengetik...";
  chatBox.appendChild(loading);
  chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll

  try {
    const res = await fetch("http://localhost:3000/ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message, type }),
    });

    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

    const data = await res.json();
    loading.innerText = data.result; // Ganti teks loading dengan hasil dari AI
  } catch (error) {
    console.error("Gagal mengambil data dari AI:", error);
    loading.innerText =
      "Gagal menghubungi AI. Periksa koneksi atau server backend. 😢";
  }
}
