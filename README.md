# 🧹 Cleaning Services Platform

An all-in-one solution for booking and managing home cleaning services. This platform consists of a cross-platform mobile app for customers, a web-based admin dashboard for management, and a robust backend API.

## 🚀 Features

### 📱 Mobile App (Customer)
- **User Authentication**: Secure login and registration.
- **Service Booking**: Browse categories (Cleaning, Handyman, etc.) and book appointments.
- **Real-time Status**: Track order status from "Pending" to "Cleaned".
- **Magazine UI**: Modern, image-rich interface.

### 💻 Admin Panel (Web)
- **SaaS-Style Dashboard**: Professional overview of business metrics.
- **Order Management**: View, filter, and update customer orders.
- **Cleaner Assignment**: Assign staff to specific jobs.
- **Status Tracking**: Visual indicators for order progress.

### 🛠 Backend (API)
- **RESTful API**: Powered by Node.js and Express.
- **Database**: MongoDB for scalable data storage.
- **Architecture**: Modular controller-service architecture.

## 🏗 Tech Stack

- **Mobile**: React Native, Expo, React Navigation
- **Frontend (Admin)**: React.js, CSS Modules
- **Backend**: Node.js, Express.js
- **Database**: MongoDB

## 📦 Project Structure

```bash
├── mobile-app/      # React Native Expo project
├── admin-panel/     # React Admin Dashboard
└── backend/         # Node.js Express API
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or Atlas URI)
- Expo CLI (`npm install -g expo-cli`)

### 1. Backend Setup
```bash
cd backend
npm install
# Create a .env file with:
# MONGO_URI=your_mongodb_connection_string
# PORT=5000
npm start
```

### 2. Admin Panel Setup
```bash
cd admin-panel
npm install
npm start
```
Access the dashboard at `http://localhost:3000`.

### 3. Mobile App Setup
```bash
cd mobile-app
npm install
# Update src/config.js with your local IP address
npx expo start
```
Scan the QR code with Expo Go on your Android/iOS device.

## 🤝 Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---
Built with ❤️ by [Khizer](https://github.com/khizer-flow)
