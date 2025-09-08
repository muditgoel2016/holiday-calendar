# Holiday Calendar Application

A full-stack holiday calendar application with React frontend and Spring Boot backend.

## Project Structure

```
holidayCalendar/
├── fe/                 # React Frontend
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .env
├── be/                 # Spring Boot Backend
│   ├── src/
│   ├── pom.xml
│   └── mvnw
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Java 11 or higher
- Maven

### Frontend Setup
```bash
cd fe
npm install
npm start
```
The frontend will run on http://localhost:3000

### Backend Setup
```bash
cd be
./mvnw spring-boot:run
```
The backend will run on http://localhost:8080

## Environment Configuration

### Frontend (.env)
```
REACT_APP_API_BASE_URL=https://mudit-demo-app.ngrok.app
```

## Deployment

### Frontend
- Deployed on Netlify: https://vermillion-parfait-c4def6.netlify.app
- Build command: `npm run build`
- Publish directory: `build`

### Backend
- Exposed via ngrok: https://mudit-demo-app.ngrok.app

## Features

- Monthly and quarterly calendar views
- Holiday data from multiple countries
- Smart suggestions for optimal vacation planning
- Responsive design
- Real-time API integration

## Technologies Used

### Frontend
- React 19
- React Big Calendar
- Moment.js
- CSS3

### Backend
- Spring Boot
- Java 11
- Maven
- REST API
