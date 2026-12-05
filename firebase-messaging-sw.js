// নোটিফিকেশন গ্রহণের সার্ভিস ওয়ার্কার — index.html এর পাশেই (একই ফোল্ডারে) রাখুন
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDK1tTGKuvFjQWoU0OEKdrUdPDbtoeYKtU",
  authDomain: "dispatch-roster-phq.firebaseapp.com",
  projectId: "dispatch-roster-phq",
  storageBucket: "dispatch-roster-phq.firebasestorage.app",
  messagingSenderId: "389072375702",
  appId: "1:389072375702:web:337e86b27c1d74090597b7"
});

// নতুন ভার্সন সঙ্গে সঙ্গে চালু হবে
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

// নোটিফিকেশনে চাপ দিলে অ্যাপ খুলে সরাসরি নোটিফিকেশন-ভিউ দেখাবে
self.addEventListener('notificationclick', function (event) {
  event.stopImmediatePropagation();
  event.notification.close();
  var d = event.notification.data || {};
  var f = d.FCM_MSG || {};
  var link = (f.fcmOptions && f.fcmOptions.link) ||
             (f.notification && f.notification.click_action) ||
             d.link || (d.fcmOptions && d.fcmOptions.link) ||
             self.registration.scope;
  var u;
  try { u = new URL(link, self.registration.scope); } catch (e) { u = new URL(self.registration.scope); }
  if (!u.searchParams.has('ntf')) u.searchParams.set('ntf', '1');
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (c.url.indexOf(self.registration.scope) === 0) {
          c.postMessage({ ntf: 1 });
          return c.focus();
        }
      }
      return self.clients.openWindow(u.href);
    })
  );
});

// অ্যাপ বন্ধ বা ব্যাকগ্রাউন্ডে থাকলে FCM নিজেই নোটিফিকেশন দেখায়
firebase.messaging();
