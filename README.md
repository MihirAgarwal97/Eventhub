# 🎟️ EventHub - Event Booking & Management Platform

![PHP](https://img.shields.io/badge/PHP-8.x-blue?logo=php)
![MySQL](https://img.shields.io/badge/MySQL-Database-orange?logo=mysql)
![HTML5](https://img.shields.io/badge/HTML5-Markup-red?logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-Styling-blue?logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow?logo=javascript)
![License](https://img.shields.io/badge/License-MIT-green)

A **modern event booking and management platform** built using **PHP, MySQL, HTML, CSS, and JavaScript**.

EventHub allows users to **discover events, book tickets, and manage bookings**, while organizers can **create and manage events with location integration**.

---

# 📚 Table of Contents

* [✨ Features](#-features)
* [🛠 Tech Stack](#-tech-stack)
* [📂 Project Structure](#-project-structure)
* [⚙️ Installation](#️-installation)
* [🚀 Usage](#-usage)
* [📸 Screenshots](#-screenshots)
* [🔮 Future Enhancements](#-future-enhancements)
* [📄 License](#-license)
* [👨‍💻 Author](#-author)

---

# ✨ Features

## 👤 User Features

* 🔐 User Authentication (Login / Signup with modal popup)
* 🌍 Browse events by **city and country**
* 🎟 Ticket booking system
* 💰 Advance booking fee (**5% for events 30+ days away**)
* 📊 Real-time ticket availability tracking
* 👤 User profile with booking history
* ❌ Event cancellation with automatic refund calculation

---

## 🎤 Organizer Features

* 📍 Post events with **Google Maps location**
* 💲 Set **ticket pricing**
* 🎫 Define **ticket limits**
* 🗓 Manage event bookings

---

## 🛡 Admin Features

* 📊 Admin dashboard
* 👥 Manage users
* 📅 Manage events
* 🎟 Manage bookings

---

## 🎨 UI & Design

* 📱 Fully **responsive design**
* ✨ Premium UI with **animations**
* 🪟 **Glassmorphism effects**
* 🔔 **SweetAlert2 notifications**
* 🔑 Social login ready (**Google / Facebook**)

---

# 🛠 Tech Stack

| Category  | Technology                           |
| --------- | ------------------------------------ |
| Frontend  | HTML5, CSS3, JavaScript (Vanilla JS) |
| Backend   | PHP 8.x                              |
| Database  | MySQL                                |
| Server    | XAMPP (Apache + MySQL)               |
| Libraries | SweetAlert2                          |

---

# 📂 Project Structure

```
eventhub/
│
├── index.html
├── events.html
├── booking-details.html
├── payment.html
├── my-bookings.html
│
├── admin/
│   ├── admin-dashboard.html
│   ├── admin-bookings.html
│   ├── admin-users.html
│
├── api/
│   ├── login.php
│   ├── signup.php
│   ├── booking.php
│   ├── events.php
│   └── ... (14 API files)
│
├── css/
│   ├── styles.css
│   ├── responsive.css
│   ├── animations.css
│   └── ... (8 CSS files)
│
├── database/
│   └── database.sql
│
└── START_SERVER.bat
```

Database contains **8 tables**

* users
* events
* bookings
* locations
* payments
* organizers
* ticket_types
* admin

---

# ⚙️ Installation

## 1️⃣ Install XAMPP

Download and install from:

https://www.apachefriends.org

---

## 2️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/eventhub.git
```

Move the folder to:

```
c:\xampp\htdocs\eventhub
```

---

## 3️⃣ Import Database

1. Open **phpMyAdmin**
2. Create database:

```
eventhub
```

3. Import file:

```
database.sql
```

---

## 4️⃣ Start Server

Run:

```
START_SERVER.bat
```

Or start **Apache + MySQL** from **XAMPP Control Panel**

---

## 5️⃣ Open Project

Open in browser:

```
http://localhost:8080/eventhub
```

---

# 🚀 Usage

## 👤 Users

* Browse events
* Book tickets
* Manage bookings
* Cancel bookings

## 🎤 Organizers

* Post events
* Add location
* Set ticket prices
* Manage bookings

## 🛡 Admin

* Manage users
* Manage events
* Manage bookings

---

# 📸 Screenshots

Add screenshots of the following pages:

* Home Page
* Events Listing
* Booking Page
* User Profile
* Admin Dashboard

Example:

```
/screenshots/homepage.png
/screenshots/events.png
/screenshots/admin-dashboard.png
```

---

# 🔮 Future Enhancements

* 💳 Payment gateway integration (Razorpay / Stripe)
* 📧 Email notifications
* 🎟 QR Code tickets
* 🤖 Event recommendation system
* 📢 Social media sharing
* 📱 Mobile app version

---

# 📄 License

This project is licensed under the **MIT License**.

---

# 👨‍💻 Author

**Mihir Agarwal**

🎓 BCA Student
💻 Web Developer

GitHub: https://github.com/yourusername
