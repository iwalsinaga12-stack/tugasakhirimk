/* ================= FIREBASE CONFIG ================= */
firebase.initializeApp({
    apiKey: "AIzaSyA-Yf7bbrSJhJiXXViCGo4nuTbWdZYJ_W0",
  databaseURL: "https://roomchat-8cf3e-default-rtdb.asia-southeast1.firebasedatabase.app",
});

const db = firebase.database();

/* ================= PHOTO HANDLING ================= */
let photoBase64 = "";

document.getElementById("photoInput").addEventListener("change", function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        photoBase64 = reader.result;
    };
    reader.readAsDataURL(file);
});

/* ================= REGISTER FUNCTION ================= */
function register() {
    const username = document.getElementById("user").value.trim();
    const password = document.getElementById("pass").value.trim();

    if (!username || !password) {
        alert("Lengkapi data");
        return;
    }

    db.ref("users/" + username).get().then((snapshot) => {
        if (snapshot.exists()) {
            alert("Username sudah terdaftar");
        } else {
            db.ref("users/" + username).set({
                password: password,
                isAdmin: false,
                photo: photoBase64 || ""
            });
            
            alert("Akun berhasil dibuat");
            location.href = "login.html";
        }
    });
}

/* ================= BACK TO LOGIN ================= */
function back() {
    location.href = "login.html";
}