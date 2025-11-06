# Culture Map India 🇮🇳

A full-stack web application showcasing the rich cultural heritage of India's 29 states. Built with React (Frontend) and Spring Boot (Backend).

## Features

- 🏠 **Home Page**: Hero section with cultural highlights
- 📍 **Regions Page**: Browse all 29 Indian states with search functionality
- 📚 **About Page**: Detailed information about each state
- 📞 **Contact Page**: Contact information
- 🔐 **Authentication**: Login and Signup functionality
- 🎨 **Modern UI**: Beautiful design with Tailwind CSS and Indian theme colors
- 📱 **Responsive**: Works seamlessly on mobile and desktop
- 🎯 **State Details**: View tourist places, festivals, arts, and traditional food for each state

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- JavaScript (JSX)

### Backend
- Spring Boot 3.5.7
- Java 17
- MongoDB (optional - currently using in-memory data)
- Maven

## Project Structure

```
CultereMap/
├── frontend/          # React application
│   ├── src/
│   │   ├── Components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React Context (Auth)
│   │   └── utils/         # Utility functions
│   └── package.json
├── backend/           # Spring Boot application
│   └── demo/
│       ├── src/main/java/
│       │   └── com/example/demo/
│       │       ├── Auth/          # Authentication
│       │       ├── Contact/      # Contact API
│       │       ├── Entity/        # Models & Controllers
│       │       └── Service/       # Business logic
│       └── pom.xml
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Java 17 or higher
- Maven (or use Maven wrapper included)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend/demo
```

2. Run the Spring Boot application:
```bash
# Windows
.\mvnw.cmd spring-boot:run

# Linux/Mac
./mvnw spring-boot:run
```

Backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

Frontend will start on `http://localhost:3000`

## API Endpoints

### States
- `GET /api/states` - Get all 29 states
- `GET /api/states/{id}` - Get state details by ID

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login user

### Contact
- `POST /api/contact` - Submit contact message

## Features in Detail

### Authentication
- User signup and login
- Protected routes (Regions and State Details require login)
- User profile sidebar
- Session persistence with localStorage

### State Information
Each state includes:
- Tourist places with images
- Famous music and dance forms
- Festivals
- Traditional food

### UI/UX
- Indian theme colors (Saffron, Green, White, Blue)
- Smooth animations and transitions
- Responsive sidebar navigation
- Loading states and error handling
- Search functionality

## Configuration

### Backend
Update `backend/demo/src/main/resources/application.properties`:
- MongoDB connection string (if using MongoDB)
- Server port (default: 8080)

### Frontend
- API base URL: `http://localhost:8080`
- CORS configured for ports 3000, 3001, 3002

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

ISC

## Author

Culture Map India Team

---

Made with ❤️ for Incredible India

