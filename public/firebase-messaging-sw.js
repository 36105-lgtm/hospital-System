importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDx4Q_7eTCA8tHxk-INP09be9FA6sJDw",
  authDomain: "hospital-system-702b6.firebaseapp.com",
  projectId: "hospital-system-702b6",
  storageBucket: "hospital-system-702b6.appspot.com",
  messagingSenderId: "808371399399",
  appId: "1:808371399399:web:e6256daa56fa1131461042"
});

const messaging = firebase.messaging();

// Background messages
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Background message:', payload);

  const title =
    payload.notification?.title ||
    payload.data?.title ||
    "Notification";

  const body =
    payload.notification?.body ||
    payload.data?.body ||
    "";

  self.registration.showNotification(title, {
    body,
    icon: '/firebase-logo.png'
  });
});