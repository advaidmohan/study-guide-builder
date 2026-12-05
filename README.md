# 📚 Study Guide Builder

A web-based learning platform designed to transform study materials into structured and easy-to-understand study guides.

The application helps students organize their learning resources, access topic-wise notes, and improve their learning experience through structured study content.

## 🚀 Features

- **Study Material Management:** Upload or add learning materials.
- **Subject Categorization:** Organize content into categories such as DBMS, Operating Systems, DSA, and Software Engineering.
- **Structured Study Guides:** Present learning materials in an organized format.
- **Flashcards:** Support interactive revision and concept practice.
- **Content Organization:** Store and manage study materials efficiently.
- **User-Friendly Interface:** Simple interface for browsing and accessing study resources.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Frontend tooling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MySQL | Database management |
| JavaScript | Application logic |

## 📂 Project Structure

```text
study-guide-builder/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   └── ...
│   └── package.json
│
├── server/
│   ├── ...
│   └── package.json
│
└── README.md
```

*The structure above is illustrative. Update folder names to match your actual project.*

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/advaidmohan/study-guide-builder.git
cd study-guide-builder
```

### 2. Install dependencies

Install the frontend and backend dependencies in their respective directories:

```bash
cd client
npm install
```

```bash
cd ../server
npm install
```

### 3. Configure the database

- Create a MySQL database.
- Configure the database connection details in your backend environment variables.
- Ensure the database server is running.

### 4. Start the backend

From the backend directory, run the development command defined in its `package.json`.

### 5. Start the frontend

From the frontend directory, run:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks backend API status |
| GET | `/api/notes` | Retrieves study notes |
| POST | `/api/notes` | Creates a study note |
| GET | `/api/notes/:id` | Retrieves a specific note |

## 🎯 Project Objective

The project aims to make studying more organized and accessible by providing a centralized platform for managing learning materials and converting them into structured study resources.

## 🔮 Future Improvements

- AI-powered study guide generation.
- Interactive quizzes and assessments.
- Advanced flashcard functionality.
- Personalized learning recommendations.
- Improved document processing.

## 👨‍💻 Author

**Advaid Mohan**

[GitHub](https://github.com/advaidmohan)
