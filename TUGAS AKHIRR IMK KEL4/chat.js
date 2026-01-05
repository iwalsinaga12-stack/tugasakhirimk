/* ================= FIREBASE CONFIG ================= */
firebase.initializeApp({
    apiKey: "AIzaSyA-Yf7bbrSJhJiXXViCGo4nuTbWdZYJ_W0",
    databaseURL: "https://chatroom-69045-default-rtdb.firebaseio.com"
});

const db = firebase.database();

/* ================= USER DATA ================= */
const user = localStorage.getItem("user");
const room = localStorage.getItem("room");
const photo = localStorage.getItem("photo");
const isAdmin = localStorage.getItem("admin") === "true";

// Set room info
document.getElementById("roomInfo").innerText = `Room: ${room}${isAdmin ? " (Admin)" : ""}`;

// Set profile photo
if (photo) {
    document.getElementById("profileImg").src = photo;
}

// Show admin controls
if (isAdmin) {
    document.getElementById("clearAll").style.display = "block";
}

/* ================= CHANGE PROFILE PHOTO ================= */
const profileImg = document.getElementById("profileImg");
const changePhoto = document.getElementById("changePhoto");

profileImg.onclick = () => {
    changePhoto.click();
};

changePhoto.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        const newPhoto = reader.result;

        // Update in Firebase
        db.ref("users/" + user + "/photo").set(newPhoto);
        
        // Update in localStorage
        localStorage.setItem("photo", newPhoto);
        
        // Update in UI
        profileImg.src = newPhoto;

        alert("Foto profil berhasil diubah");
    };
    reader.readAsDataURL(file);
};

/* ================= SEND MESSAGE ================= */
function sendMessage() {
    const text = document.getElementById("msgInput").value.trim();
    if (!text) return;

    db.ref("rooms/" + room + "/messages").push({
        user: user,
        text: text,
        time: Date.now(),
        photo: localStorage.getItem("photo"),
        admin: isAdmin
    });

    document.getElementById("msgInput").value = "";
}

// Send message on Enter key
document.getElementById("msgInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});

/* ================= DISPLAY MESSAGES ================= */
db.ref("rooms/" + room + "/messages").on("child_added", (snapshot) => {
    const message = snapshot.val();
    const div = document.createElement("div");
    div.id = "msg-" + snapshot.key;
    div.className = "msg " + (message.user === user ? "me " : "") + (message.admin ? "admin" : "");

    div.innerHTML = `
        <img class="avatar" src="${message.photo || ''}">
        <div class="bubble">
            <div class="user">
                ${message.user}
                ${isAdmin ? `<span class="delete" onclick="deleteMsg('${snapshot.key}')">🗑️</span>` : ""}
            </div>
            <div>${message.text}</div>
            <div class="time">${new Date(message.time).toLocaleTimeString('id-ID')}</div>
        </div>
    `;

    document.getElementById("messages").appendChild(div);
    document.getElementById("messages").scrollTop = document.getElementById("messages").scrollHeight;
});

/* ================= DELETE SINGLE MESSAGE ================= */
function deleteMsg(id) {
    if (!isAdmin) return;
    
    if (confirm("Hapus pesan ini?")) {
        db.ref("rooms/" + room + "/messages/" + id).remove();
    }
}

/* ================= DELETE ALL MESSAGES ================= */
document.getElementById("clearAll").onclick = () => {
    if (!isAdmin) return;
    
    if (confirm("Hapus SEMUA pesan di room ini?")) {
        db.ref("rooms/" + room + "/messages").remove();
    }
};

/* ================= REALTIME MESSAGE REMOVAL ================= */
db.ref("rooms/" + room + "/messages").on("child_removed", (snapshot) => {
    const element = document.getElementById("msg-" + snapshot.key);
    if (element) element.remove();
});