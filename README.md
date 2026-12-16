# 🏫 Rudra 91 — Smart School Management Portal

A modern, real-time **School Management Web Portal & Admin Control App** built as a portfolio project for **Kotalpur Madhusudan High School**. Designed with a focus on real-world usability, live cloud synchronization, and responsive UI.

> **Disclaimer:** This is an unofficial portfolio demonstration project built for educational and showcase purposes.

---

## 🌐 Live Demo
- **Main School Portal:**[ https://rudrasardar91.github.io/School-Admin-Portal/](https://rudrasardar91.github.io/School-portal/) *(https://github.com/RudraSardar91/School-portal)*
- **Admin Control App:** https://rudrasardar91.github.io/School-portal/admin.html

---

## ✨ Key Features

### 🖥️ Main School Portal (`index.html`)
- **Cyber Preloader & Vault Login:** Animated loading screen and circular progress verification system.
- **Live Dashboard Overview:** Real-time synced student count, attendance percentage, today's collection, recent admissions table, and dynamic monthly fee analytics powered by **Chart.js**.
- **Student & Faculty Directory:** Searchable database of **1,240+ student records** and **40 faculty/staff members**.
- **Online Fee Payment Portal (Demo):** Roll-number lookup, itemized fee selection, realistic multi-method checkout (**UPI with QR, Debit/Credit Card, Net Banking**), bank processing simulation, transaction history (`localStorage`), and **Official Printable Digital Receipts** with custom SVG school emblem.
- **Smart Digital Student ID Card Generator:** Instant ID card generation from student records with custom photo upload, blood group selection, scannable **Verification QR Code**, and PDF print support.
- **Live Activities & Media Gallery:** Displays photos and videos uploaded directly from mobile/desktop with full-aspect-ratio viewing and a **Lightbox** zoom preview.
- **User Auth & Interactive Utilities:** Firebase User Login/Registration (with Lottie animations), Draggable Floating Support Ticket System (auto-saves position), Emergency Broadcast Pop-up with **AI Voice (Bengali & English)**, Live Notice Marquee, Cybernetic HUD Clock with voice time alerts, and Multi-Theme Switcher (Light, Dark, Sky Blue).

### 🛡️ Admin Control App (`admin.html`)
- **Secure Admin Access:** Protected with Firebase Email/Password Authentication.
- **Website Maintenance Lock:** One-click toggle to lock/unlock the main portal in real time.
- **Live Analytics & Security Audit Logs:** Real-time online user counter (Firebase Presence `onDisconnect`) and activity audit logs.
- **Direct Media Uploader:** Upload photos and videos directly from a mobile gallery or PC to the live portal via **Cloudinary Unsigned Upload API**.
- **Full Content Control:** Publish live notices, trigger/stop emergency broadcasts, reply to or delete support tickets, update dashboard stats, manage monthly fee charts, and add/delete student admissions.

---

## ⚙️ How It Works (System Architecture)

1. **Frontend Layer:** Built with pure **HTML5, CSS3, and Vanilla JavaScript (ES6+)** without heavy frameworks for fast loading and clean modularity.
2. **Real-Time Sync (BaaS):** Uses **Firebase Realtime Database** to instantly sync notices, broadcasts, stats, charts, support tickets, and admissions between `admin.html` and `index.html` without page reloads.
3. **Authentication & Security:** Uses **Firebase Authentication** for admin and user accounts, along with real-time presence tracking and security audit logging.
4. **Cloud Media Pipeline:** Media selected from a mobile/PC device is uploaded directly to **Cloudinary**, which returns a secure CDN URL that is automatically stored in Firebase and rendered live in the gallery.
5. **Client-Side Persistence:** Fee payment receipts/history and draggable support button positions are stored locally in the browser using `localStorage`.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend / Cloud:** Firebase Realtime Database, Firebase Authentication
- **Media Hosting:** Cloudinary API
- **Libraries & APIs:** Chart.js, FontAwesome, Lottie Player, QR Server API, Web Speech API
- **Deployment:** GitHub Pages

---

## 👤 Author

**Rudra Sardar**  
- Portfolio Project — *Rudra 91 Portal (2026)*
