const API_URL = "http://localhost:8080/api/messages";

const messageList = document.getElementById("messageList");
const messageForm = document.getElementById("messageForm");

//ambil semua pesan saat halaman dimuat
async function loadMessages() {
    messageList.innerHTML = "<li> Memuat pesan... </li>";
    try{
        const res = await fetch(API_URL);
        const messages = await res.json();
        messageList.innerHTML = "";

        messages.forEach(msg => {
            const li = document.createElement("li");
            li.innerHTML = `<strong>${msg.name}:</strong> ${msg.text}`;
            messageList.appendChild(li);
        });
    } catch (error) {
        messageList.innerHTML = "<li> Gagal memuat pesan </li>";
    }
}

//kirim pesan baru
messageForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const text = document.getElementById("text").value.trim();

    if (!name || !text) return alert("Nama dan pesan tidak boleh kosong");
    const newMessage = { name, text };
    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(newMessage)
        });

        if (res.ok) {
            messageForm.reset();
            loadMessages();
        } else {
            alert("Gagal mengirim pesan");
        }

    } catch (error) {
        alert("Gagal Koneksi ke API Backend");
    }
});

//jalankan fungsi saat halaman dimuat
loadMessages();
