# FitFlow Gym Management & Public Website

FitFlow is a modern, high-fidelity, responsive **Gym Management Web Application & Public Website** built using React.js (Vite), Tailwind CSS v4, and Firebase. 

Designed with a **mobile-first interface**, dynamic widgets, and **Hash Routing compatibility**, the application is fully optimized to be packaged directly into a native Android APK using **Capacitor** or **Cordova**.

---

## ⚡ Dual-Purpose Architecture

1. **Public Website**: A stunning, conversion-focused landing page for gym visitors.
   - **Home**: Banner, dynamic counter statistics, key highlights, certified trainer lists, and client reviews.
   - **About**: Gym history, Certified badges, chronological timeline.
   - **Services**: Description of training programs and an interactive weekly timetable scheduler.
   - **Membership Plans**: Dynamic pricing boxes loaded directly from the active database.
   - **Contact**: Hours, SVG Custom styled Map locator, and an inquiries form.
2. **Admin Backend Dashboard**: A secure administrative panel accessed via `/login` to govern gym logistics.
   - **KPI Metrics**: Total members, active counts, expired alerts, and today's live attendance.
   - **Visual Analytics**: Interactive area charts (Monthly revenue trends) and donut splits (members plan distribution) powered by `recharts`.
   - **Members CRUD**: Search directory, plan assignments, profile side-drawers, and **QR Code mock badges**.
   - **Attendance Ledger**: Mark present/absent registers, monthly summaries, and a **QR Code Check-In Scanner Simulator** (complete with check-in audio beeps!).
   - **Inquiries Inbox**: Review and mark messages received from the public website contact form with a glowing unread alert border.
   - **Financial Ledger**: Ledger of payment histories and dynamic renewals.
   - **Printable Invoices**: Generates digital receipts with automatic **hardware printing CSS overrides** and **vector PDF exporters** (using `jspdf`).
   - **Settings & Sandbox Seeder**: Manage gym metadata, update passwords, and click a **Force Seed Database** button to reset/seed the database immediately with mock members, plans, payments, and logs.

---

## 🔥 Dual-Mode Backend Adapter

FitFlow is engineered with a **Dual-Mode Backend Adapter** (`src/firebase/config.js`):
* **Real Firebase Mode**: When valid Firebase environment variables (`VITE_FIREBASE_API_KEY`, etc.) are detected, the app binds directly to native Firestore with offline caching, Firebase Auth, and Firebase Storage.
* **Local Sandbox Mock Mode**: If no credentials are found, the app gracefully falls back to a **real-time PubSub LocalStorage database emulation**. It lets you interact with the app, perform full CRUD operations, mark registers, and process bills immediately upon local launch!
  * **Demo Sandbox Admin Email**: `admin@fitflow.com`
  * **Demo Sandbox Admin Password**: `password123`

---

## 📊 Sample Firestore Collection Schema

If you connect to a live Firebase backend, create the following collections:

### 1. `members`
```json
{
  "name": "Alex Mercer",
  "email": "alex.mercer@gmail.com",
  "phone": "9876543210",
  "gender": "Male",
  "age": 26,
  "avatar": "https://images.unsplash.com/photo-...",
  "planId": "plan_quarterly",
  "planName": "Quarterly Warrior",
  "startDate": "2026-03-26",
  "expiryDate": "2026-06-26",
  "paymentStatus": "Paid",
  "lastAttendance": "2026-05-26",
  "createdAt": "Timestamp"
}
```

### 2. `attendance`
```json
{
  "memberId": "mem_1",
  "memberName": "Alex Mercer",
  "dateStr": "2026-05-26",
  "status": "Present",
  "timestamp": "Timestamp"
}
```

### 3. `membershipPlans`
```json
{
  "name": "Quarterly Warrior",
  "price": 79,
  "duration": 3,
  "durationUnit": "months",
  "description": "Gym access + group fitness classes."
}
```

### 4. `payments`
```json
{
  "memberId": "mem_1",
  "memberName": "Alex Mercer",
  "amount": 79,
  "planId": "plan_quarterly",
  "planName": "Quarterly Warrior",
  "date": "2026-03-26",
  "startDate": "2026-03-26",
  "expiryDate": "2026-06-26",
  "method": "Credit Card",
  "invoiceNo": "INV-2026-8842",
  "createdAt": "Timestamp"
}
```

### 5. `messages`
```json
{
  "name": "Tony Stark",
  "email": "tony@stark.com",
  "phone": "9000000007",
  "subject": "Corporate Gym Memberships",
  "message": "Looking to enroll my design engineering team...",
  "read": false,
  "createdAt": "Timestamp"
}
```

### 6. `notifications`
```json
{
  "title": "Membership Expired",
  "message": "John Miller's plan expired 15 days ago.",
  "type": "alert",
  "targetId": "mem_3",
  "read": false,
  "createdAt": "Timestamp"
}
```

---

## 🛠️ Local Development Setup

Follow these steps to run the project on your machine:

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **(Optional) Configure Firebase Backend**:
   Open the `.env` file in the root directory and paste your Firebase credentials:
   ```env
   VITE_FIREBASE_API_KEY=YOUR_API_KEY
   VITE_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
   VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
   VITE_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
   VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID
   VITE_FIREBASE_APP_ID=YOUR_APP_ID
   ```

3. **Launch the development server**:
   ```bash
   npm run dev
   ```
   Open your browser to the URL shown in the terminal (usually `http://localhost:5173`).

4. **Access the Backend Panel**:
   Click on the **Admin Portal** button on the header or navigate directly to `#/login` (or `/login`). Use the quick-fill button to log in!
   * *If running in Local Sandbox Mode*, navigate to **Settings** and click **Force Seed Database** to populate the rosters instantly with mock members, analytical charts, transactions, and logs!

---

## 📱 Mobile APK Conversion Guide (using Capacitor)

FitFlow is pre-configured to be converted into a native Android APK:
* **Relative Assets Base (`./`)**: Configured in `vite.config.js` to ensure the APK loads assets properly via the local `file://` webview protocol.
* **Hash Routing (`HashRouter`)**: Prevents webview page reloads from throwing 404 errors inside mobile files.

Follow these simple steps to compile FitFlow into a native Android APK:

### 1. Install Capacitor
In the root directory of your project, run:
```bash
npm install @capacitor/core @capacitor/cli
```

### 2. Initialize Capacitor
Initialize Capacitor with your App details (App Name: `FitFlow`, Bundle ID: `com.fitflow.manager`):
```bash
npx cap init FitFlow com.fitflow.manager --web-dir=dist
```

### 3. Build the React Project
Compile the optimized production bundle of the React app:
```bash
npm run build
```
This compiles all files and outputs them to the `dist/` directory.

### 4. Add the Android Platform
Install the Capacitor Android package and add the platform target:
```bash
npm install @capacitor/android
npx cap add android
```
This initializes a native Android project folder (`android/`) inside your root directory.

### 5. Synchronize Web Code with Native Project
Copy your compiled bundle assets into the native Android webview container:
```bash
npx cap sync
```

### 6. Run & Compile APK in Android Studio
Open the project in Android Studio to build the debug/release APK:
```bash
npx cap open android
```
* Once **Android Studio** launches and finishes indexing the project, select **Build > Build Bundle(s) / APK(s) > Build APK(s)** in the top menu.
* Your compiled mobile APK will be saved under `android/app/build/outputs/apk/debug/app-debug.apk` ready to be installed on any Android phone!
