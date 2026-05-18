import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getMessaging,
  getToken,
  onMessage
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js";

console.log("Firebase started");

const firebaseConfig = {
  apiKey: "AIzaSyDx4Q_7eTCA8tHxk-INP09be9FA6sJDw",
  authDomain: "hospital-system-702b6.firebaseapp.com",
  projectId: "hospital-system-702b6",
  storageBucket: "hospital-system-702b6.appspot.com",
  messagingSenderId: "808371399399",
  appId: "1:808371399399:web:e6256daa56fa1131461042"
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

// Foreground messages (when tab is open)
onMessage(messaging, (payload) => {
  console.log("Foreground message:", payload);

  new Notification(
    payload.notification?.title || "Notification",
    {
      body: payload.notification?.body || "",
      icon: "/firebase-logo.png"
    }
  );
});

async function setupNotifications() {
  try {
    console.log("Requesting permission...");

    const permission = await Notification.requestPermission();
    console.log("Permission:", permission);

    if (permission !== "granted") {
      console.log("Notifications denied");
      return;
    }

    const token = await getToken(messaging, {
      vapidKey: "BHa8tIqgxN6WLzvFPlNq3G2RKryKHdxRnbZ4kwJtBGZNgVVROTRan23Eg-nf-3l0WjuSBulN54S8j7676eJqFk4"
    });

    console.log("TOKEN:", token);

    await fetch("/save-token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ token })
    });

    console.log("Token saved");
  } catch (err) {
    console.error("Notification setup error:", err);
  }
}

setupNotifications();