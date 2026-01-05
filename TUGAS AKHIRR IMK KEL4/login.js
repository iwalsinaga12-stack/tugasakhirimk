/* ================= FIREBASE CONFIG ================= */
firebase.initializeApp({
    apiKey: "AIzaSyA-Yf7bbrSJhJiXXViCGo4nuTbWdZYJ_W0",
  databaseURL: "https://roomchat-8cf3e-default-rtdb.asia-southeast1.firebasedatabase.app",
});

const db = firebase.database();

/* ================= LOGIN FUNCTION ================= */
function login() {
    const username = document.getElementById("user").value.trim();
    const password = document.getElementById("pass").value.trim();
    const roomName = document.getElementById("room").value.trim();

    if (!username || !password || !roomName) {
        alert("Lengkapi data");
        return;
    }

    db.ref("users/" + username).get().then((snapshot) => {
        if (!snapshot.exists()) {
            alert("Akun tidak ditemukan");
            return;
        }

        if (snapshot.val().password !== password) {
            alert("Password salah");
            return;
        }

        // Save to localStorage
        localStorage.setItem("user", username);
        localStorage.setItem("room", roomName);
        localStorage.setItem("admin", snapshot.val().isAdmin);
        localStorage.setItem("photo", snapshot.val().photo || "");

        // Redirect to chat
        location.href = "chat.html";
    });
}

/* ================= GO TO REGISTER ================= */
function toRegister() {
    location.href = "register.html";
}