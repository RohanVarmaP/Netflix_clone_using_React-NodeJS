# 🎬 Netflix Clone – Full Stack Web Application

A full-stack Netflix-inspired movie streaming application built using **React, TypeScript, Node.js, Express.js, and MongoDB**. The application provides an interactive movie browsing experience with user authentication, movie recommendations, and AI-powered features.

🌐 **Live Demo:** [Netflix Clone](https://netflix-clone-using-react-nodejs-1.onrender.com/)

---

## 🚀 Features

- **User Authentication**
  - User registration and login.
  - JWT-based authentication.
  - HTTP-only cookies for secure token storage.
  - Protected routes.

- **Movie Browsing**
  - Browse movies using the TMDB API.
  - Display movie posters and backdrops.
  - View movie details and descriptions.
  - Watch movie trailers through YouTube.

- **AI Movie Recommendations**
  - AI-powered movie recommendation functionality.
  - Personalized movie discovery.

- **Responsive UI**
  - Netflix-inspired user interface.
  - Responsive movie cards and navigation.
  - Interactive UI components.

- **Backend & Database**
  - RESTful APIs using Express.js.
  - MongoDB database integration using Mongoose.
  - Password hashing using bcrypt.
  - Cookie-based authentication.

---

## 🛠️ Technologies Used

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router
- Swiper.js
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- CORS
- Cookie Parser

### APIs & Services
- TMDB API – Movie information, posters, and trailers.
- Google Gemini API – AI-powered movie recommendations.

### Deployment
- Render – Frontend and backend hosting.
- MongoDB Atlas – Cloud database.

---

## 📂 Project Structure

```text
Netflix_Clone/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── Pages/
│   │   ├── stores/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env.local
│   ├── package.json
│   └── vite.config.ts
│
└── backend/
    ├── config/
    │   └── db.js
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── .env
    ├── server.js
    └── package.json
```

*Note: The folder structure above is representative. Adjust directory names to match your actual repository.*

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/RohanVarmaP/Netflix_clone_using_React-NodeJS.git

cd Netflix_clone_using_React-NodeJS
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_GENAI_API_KEY=your_google_genai_api_key
```

Start the frontend development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## 🔑 API Keys & Configuration

The application requires the following services:

| Service | Purpose |
|---|---|
| TMDB API | Fetch movie information and images |
| Google Gemini API | AI-powered recommendations |
| MongoDB Atlas | Store user information and application data |

Get your API credentials:

- TMDB: https://www.themoviedb.org/settings/api
- Google AI Studio: https://aistudio.google.com/

**Security:** Never commit `.env`, `.env.local`, API keys, database credentials, or JWT secrets to GitHub. Add these files to `.gitignore`.

For production, configure environment variables through the Render dashboard. If the Google Gemini API key is exposed through a `VITE_` variable, it is publicly accessible in the frontend bundle. Use a backend endpoint to protect private API credentials.

---

## 🌍 Deployment

The application is deployed using Render.

- **Frontend:** Render Static Site
- **Backend:** Render Web Service
- **Database:** MongoDB Atlas

For production deployment, configure the frontend API URL to point to the deployed backend and configure the backend CORS origin to match the deployed frontend URL exactly.

---

## 📸 Screenshots

Add screenshots of your application here to showcase:

- Home Page
- Sign In / Sign Up
- Movie Details
- AI Recommendations
- Movie Trailers

Example:

```md
![Home Page](screenshots/homepage.png)
```

---

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building full-stack applications using React and Node.js.
- Developing RESTful APIs using Express.js.
- Integrating MongoDB with Mongoose.
- Implementing JWT authentication and HTTP-only cookies.
- Managing frontend and backend communication using Axios.
- Integrating third-party APIs.
- Implementing AI-powered application features.
- Deploying full-stack applications using Render.

---

## 🤝 Contributing

Contributions, suggestions, and feedback are welcome!

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Submit a pull request.

---

## 👨‍💻 Author

**Rohan Varma**

- GitHub: [@RohanVarmaP](https://github.com/RohanVarmaP)

---

⭐ If you like this project, consider giving it a star!

**Disclaimer:** This project is developed for educational and portfolio purposes. Netflix is a trademark of Netflix, Inc. This project is not affiliated with or endorsed by Netflix.
