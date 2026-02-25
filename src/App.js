// 🔥 REPLACE WITH YOUR REAL FIREBASE CONFIG
const firebaseConfig = {
   apiKey: "AIzaSyAEVqU1aXI2Jf0QcqYRqSEyFv1Bwb3zo-8",
  authDomain: "soil-moisture-112de.firebaseapp.com",
  databaseURL: "https://soil-moisture-112de-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "soil-moisture-112de",
  storageBucket: "soil-moisture-112de.firebasestorage.app",
  messagingSenderId: "227498488106",
  appId: "1:227498488106:web:c281365c0e0e12ad26ae53"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// Wait until page fully loads
window.onload = function () {

  const soilEl = document.getElementById("soil");
  const tempEl = document.getElementById("temp");
  const humEl = document.getElementById("hum");
  const pumpIndicator = document.getElementById("pumpIndicator");
  const pumpText = document.getElementById("pumpText");

  // 🔥 LIVE DATA LISTENER
  database.ref("/").on("value", function (snapshot) {
    const data = snapshot.val();
    console.log("Firebase Data:", data);

    if (data) {
      soilEl.innerText = data.soil_moisture_level;
      tempEl.innerText = data.temperature + " °C";
      humEl.innerText = data.humidity + " %";

      if (data.pump_status) {
        pumpIndicator.classList.remove("off");
        pumpIndicator.classList.add("on");
        pumpText.innerText = "ON";
      } else {
        pumpIndicator.classList.remove("on");
        pumpIndicator.classList.add("off");
        pumpText.innerText = "OFF";
      }
    }
  });

  // ✅ MAKE FUNCTIONS GLOBAL
  window.startPump = function () {
    database.ref("/").update({
      pump_status: true
    });
  };

  window.stopPump = function () {
    database.ref("/").update({
      pump_status: false
    });
  };

};