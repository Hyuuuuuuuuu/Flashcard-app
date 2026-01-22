# Flashcard Learning - Spaced Repetition System

A full-stack web application designed to help users memorize vocabulary and concepts effectively using the **Spaced Repetition System (SM-2 Algorithm)**. This project demonstrates a clean architecture with a **Spring Boot** backend and a modern **React** frontend.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## Features

* **Smart Learning:** Implements the **SM-2 Algorithm** (SuperMemo 2) to calculate the optimal next review date based on user performance (Quality 0-5).
* **Spaced Repetition:** Automatically schedules cards for review:
    * Forgot/Hard -> Review sooner (1 day).
    * Good/Easy -> Review later (interval increases based on EF Factor).
* **Flashcard Management:** Create, Read, Update, and Delete (CRUD) vocabulary cards.
* **Interactive UI:**  3D Card Flip animation.
    * Review session with "Due Today" filtering.
    * Responsive design.

## Tech Stack

### Backend
* **Language:** Java 21
* **Framework:** Spring Boot 3.5.9
* **Database:** MySQL
* **ORM:** Spring Data JPA (Hibernate)
* **Tools:** Maven, Lombok, Spring Validation

### Frontend
* **Library:** React 19
* **Build Tool:** Vite
* **Routing:** React Router DOM v7
* **HTTP Client:** Axios
* **Styling:** CSS Modules & Animations

## Project Structure

```bash
flashcard-app/
├── backend/            # Spring Boot Application
│   ├── src/main/java   # Controllers, Services, Repositories, Entities
│   └── pom.xml         # Maven dependencies
├── frontend/           # React Application
│   ├── src/components  # React Components (StudySession, CardList, etc.)
│   ├── src/services    # API integration
│   └── package.json    # Node dependencies
└── README.md

Installation & Setup

Prerequisites

Java JDK 21 or higher.
Node.js (v18+ recommended).
MySQL running on localhost.

1. Database Configuration

Create a MySQL database named flashcard_db.

Note: The backend is configured to connect to root with no password by default. Check backend/src/main/resources/application.properties if you need to change credentials.

2. Run Backend

cd backend
# Using Maven Wrapper (Windows)
./mvnw.cmd spring-boot:run
# Using Maven Wrapper (Mac/Linux)
./mvnw spring-boot:run

The backend will start at http://localhost:8081.

3. Run Frontend
Open a new terminal:

cd frontend
npm install
npm run dev

How It Works (The Algorithm)
The core logic lies in the Sm2Algorithm.java. It adjusts the Ease Factor (EF) and Interval based on the user's rating:

Quality < 3 (Forgot): Reset repetition count. Interval = 1 day.
Quality >= 3 (Remembered):
    Update EF (Ease Factor) using the SM-2 formula.
    Calculate next interval: Interval * EF.
    Schedule the nextReviewDate.


Contributing

Contributions, issues, and feature requests are welcome!

Author
Nguyen Quoc Minh Huy

GitHub: https://github.com/Hyuuuuuuuuu

Email: nguyenquocminhhuy2004@gmail.com