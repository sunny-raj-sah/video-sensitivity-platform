Video Sensitivity Processing Platform
📋 Project Overview
A comprehensive full-stack video processing and streaming application that enables users to upload videos, processes them for content sensitivity analysis, and provides seamless video streaming capabilities with real-time progress tracking.

🎯 Core Features
Video Upload & Storage: Secure video upload system with file validation

Sensitivity Analysis: Automated content screening with safe/flagged classification

Real-time Processing: Live progress updates via WebSocket

Video Streaming: HTTP range request support for seamless playback

Multi-tenant Architecture: User isolation and data segregation

Role-Based Access Control: Admin, Editor, and Viewer roles

Responsive Dashboard: Real-time monitoring and analytics

🏗️ Architecture
Technology Stack
Backend:

Runtime: Node.js v18+

Framework: Express.js

Database: MongoDB with Mongoose ODM

Real-time: Socket.io

Authentication: JWT with bcrypt

File Handling: Multer for uploads

Video Processing: FFmpeg for metadata extraction

Validation: Express Validator

Frontend:

Framework: React 18 with Vite

Styling: Tailwind CSS

State Management: React Context API

HTTP Client: Axios

Real-time: Socket.io Client

Routing: React Router DOM

Icons: React Icons

Forms: React Dropzone for uploads

Infrastructure:

File Storage: Local file system (configurable for cloud storage)

Video Processing: FFmpeg pipeline

Hosting: Platform-agnostic (Heroku, Railway, Vercel compatible)

Database: MongoDB Atlas or local MongoDB

📁 Project Structure
text
video-sensitivity-platform/
├── backend/ # Node.js + Express Backend
│ ├── src/
│ │ ├── config/ # Configuration files
│ │ │ ├── db.js # MongoDB connection
│ │ │ └── multer.js # File upload configuration
│ │ ├── controllers/ # Route controllers
│ │ │ ├── authController.js
│ │ │ └── videoController.js
│ │ ├── middleware/ # Custom middleware
│ │ │ ├── authMiddleware.js
│ │ │ └── roleMiddleware.js
│ │ ├── models/ # Mongoose models
│ │ │ ├── User.js
│ │ │ ├── Video.js
│ │ │ └── Organization.js
│ │ ├── routes/ # API routes
│ │ │ ├── authRoutes.js
│ │ │ └── videoRoutes.js
│ │ ├── services/ # Business logic
│ │ │ └── videoProcessor.js
│ │ ├── sockets/ # Socket.io configuration
│ │ │ └── socket.js
│ │ ├── utils/ # Utility functions
│ │ │ └── jwt.js
│ │ └── app.js # Express app configuration
│ ├── uploads/ # Video storage (auto-created)
│ ├── .env # Environment variables
│ ├── .env.example # Environment template
│ ├── package.json
│ └── server.js # Server entry point
│
└── frontend/ # React Frontend
├── src/
│ ├── components/ # Reusable components
│ │ ├── Auth/ # Authentication components
│ │ ├── Video/ # Video-related components
│ │ ├── Layout/ # Layout components
│ │ └── Common/ # Common components
│ ├── context/ # React Context
│ │ ├── AuthContext.jsx
│ │ └── VideoContext.jsx
│ ├── pages/ # Page components
│ │ ├── Dashboard.jsx
│ │ ├── Library.jsx
│ │ ├── Upload.jsx
│ │ └── Stream.jsx
│ ├── services/ # API services
│ │ ├── api.js
│ │ ├── auth.js
│ │ └── video.js
│ ├── styles/ # Global styles
│ │ └── main.css
│ ├── socket.js # Socket.io client
│ ├── App.jsx # Main App component
│ └── main.jsx # Entry point
├── .env
├── .env.example
├── package.json
├── vite.config.js
└── tailwind.config.js
🚀 Installation & Setup
Prerequisites
Node.js v18 or higher

MongoDB (local installation or MongoDB Atlas account)

FFmpeg (for video processing)

Git (for version control)

Step 1: Clone the Repository
bash
git clone https://github.com/yourusername/video-sensitivity-platform.git
cd video-sensitivity-platform
Step 2: Backend Setup
bash
cd backend

# Install dependencies

npm install

# Create environment file

cp .env.example .env

# Edit .env file with your configuration

# nano .env or open in text editor

Environment Variables (backend/.env):

env

# MongoDB Connection

MONGO_URI=mongodb://localhost:27017/video-platform

# or use MongoDB Atlas:

# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/video-platform

# JWT Configuration

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Server Configuration

PORT=5000
NODE_ENV=development

# CORS (for frontend)

CORS_ORIGIN=http://localhost:3000

# File Upload

MAX_FILE_SIZE=200MB
ALLOWED_FILE_TYPES=video/mp4,video/mkv,video/webm
Step 3: Frontend Setup
bash
cd frontend

# Install dependencies

npm install

# Create environment file

cp .env.example .env
Environment Variables (frontend/.env):

env

# API Configuration

VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
Step 4: Install FFmpeg
Windows:
Download FFmpeg from https://www.gyan.dev/ffmpeg/builds/

Extract to a folder (e.g., D:\software\ffmpeg)

Add to PATH environment variable:

Add D:\software\ffmpeg\bin to System PATH

Or set path in videoProcessor.js directly

macOS:
bash
brew install ffmpeg
Ubuntu/Debian:
bash
sudo apt-get update
sudo apt-get install ffmpeg
Step 5: Start the Application
Terminal 1 - Backend:

bash
cd backend
npm start

# Server starts on http://localhost:5000

Terminal 2 - Frontend:

bash
cd frontend
npm run dev

# Frontend starts on http://localhost:3000

Step 6: Verify Installation
Open browser: http://localhost:3000

Register a new account

Upload a test video

Monitor real-time processing

Stream processed video

🔧 Configuration
Backend Configuration
Database Models:
User Model:

Name, Email, Password (hashed)

Role: admin/editor/viewer

Organization reference

Timestamps

Video Model:

Title, Filename, File path

Status: uploaded/processing/processed/failed

Sensitivity: safe/flagged/unknown

Metadata: duration, resolution, codec

Organization and user references

Organization Model:

Organization name

User and video references

Video Processing Pipeline:
Upload Validation: File type and size check

Storage: Secure organization/user folder structure

Metadata Extraction: Using FFmpeg (duration, resolution, codec)

Sensitivity Analysis: Simulated algorithm (70% safe probability)

Real-time Updates: Socket.io progress events (10%, 40%, 70%, 100%)

Streaming Preparation: Video ready for HTTP range requests

Frontend Configuration
State Management:
AuthContext: User authentication state

VideoContext: Video operations and real-time updates

Routing:
Public routes: /login, /register

Protected routes: /dashboard, /library, /upload, /stream/:id

Role-based access control

📡 API Documentation
Authentication Endpoints
Register User
http
POST /api/auth/register
Content-Type: application/json

{
"name": "John Doe",
"email": "john@example.com",
"password": "password123",
"orgName": "ExampleCorp"
}
Response:

json
{
"token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
"user": {
"\_id": "60d21b4667d0d8992e610c85",
"name": "John Doe",
"email": "john@example.com",
"role": "admin",
"orgId": "60d21b4667d0d8992e610c86"
}
}
Login User
http
POST /api/auth/login
Content-Type: application/json

{
"email": "john@example.com",
"password": "password123"
}
Video Endpoints
Upload Video
http
POST /api/videos/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

video: <video-file>
Response:

json
{
"message": "Video uploaded successfully",
"video": {
"\_id": "60d21b4667d0d8992e610c87",
"title": "sample-video.mp4",
"filename": "1624456789012-sample-video.mp4",
"status": "uploaded",
"sensitivity": "unknown",
"createdAt": "2024-01-23T10:15:30.123Z"
}
}
Get All Videos
http
GET /api/videos
Authorization: Bearer <token>
Get Single Video
http
GET /api/videos/:id
Authorization: Bearer <token>
Stream Video
http
GET /api/videos/:id/stream
Authorization: Bearer <token>
Range: bytes=0-
Socket.io Events
From Server:
video:progress - Processing progress update

json
{ "videoId": "60d21b4667d0d8992e610c87", "progress": 40 }
video:completed - Processing completed

json
{ "videoId": "60d21b4667d0d8992e610c87", "status": "safe" }
video:failed - Processing failed

json
{ "videoId": "60d21b4667d0d8992e610c87", "error": "Processing error" }
From Client:
authenticate - Send token for authentication

json
{ "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." }
👥 User Roles & Permissions
Admin Role
Full system access

User management

System settings

View all organization videos

Upload, edit, delete videos

Editor Role
Upload videos

Manage own videos

View organization videos

Cannot manage users

Cannot access system settings

Viewer Role
View videos only

Cannot upload videos

Cannot edit any content

Read-only access

🎬 User Workflow

1. Registration & Login
   New user registers with organization

Receives JWT token for authentication

Auto-login after registration

2. Dashboard Overview
   View video statistics

Monitor processing queue

Quick actions for common tasks

Real-time system status

3. Video Upload
   Drag & drop interface

File validation (type, size)

Upload progress indicator

Automatic processing trigger

4. Processing Phase
   Real-time progress updates (10%, 40%, 70%, 100%)

Sensitivity analysis (70% safe probability)

Metadata extraction (duration, resolution, codec)

Status updates (uploaded → processing → processed)

5. Video Library
   Filter videos by status (all/safe/flagged/processing)

Search by title/filename

Sort by date, status, sensitivity

Quick actions for each video

6. Video Streaming
   HTTP range request support

Adaptive bitrate streaming

Fullscreen playback

Volume controls

Sensitivity status display

🔒 Security Features
Authentication & Authorization
JWT-based authentication

Password hashing with bcrypt

Token expiration (7 days)

Role-based middleware

Route protection

Data Security
Organization-based data isolation

Secure file upload validation

File type and size restrictions

Secure file storage structure

API Security
CORS configuration

Rate limiting (implementable)

Input validation

Error handling without sensitive data exposure

🧪 Testing
Backend Testing
bash
cd backend

# Run tests

npm test

# Test specific endpoints

npm run test:auth
npm run test:videos
Frontend Testing
bash
cd frontend

# Run tests

npm test

# Run in watch mode

npm run test:watch
Manual Testing Scenarios
Authentication Test

Register new user

Login with credentials

Token validation

Logout functionality

Video Upload Test

Valid video file upload

Invalid file type rejection

Large file size rejection

Upload progress tracking

Processing Test

Real-time progress updates

Sensitivity classification

Metadata extraction

Error handling

Streaming Test

Video playback

Seek functionality

Range requests

Multiple quality streams

VITE_API_URL=https://your-backend.herokuapp.com/api
VITE_SOCKET_URL=https://your-backend.herokuapp.com
📊 Monitoring & Logging
Backend Logging
javascript
// Development logging
console.log('Processing started:', videoId);

// Production logging
logger.info('Video uploaded', { videoId, userId });
logger.error('Processing failed', { error, videoId });
Performance Monitoring
Response time tracking

Error rate monitoring

Database query optimization

Memory usage monitoring

🔄 Development Workflow
Git Workflow
bash

# Feature branch workflow

git checkout -b feature/video-upload
git add .
git commit -m "feat: add video upload with progress tracking"
git push origin feature/video-upload

# Create Pull Request

Code Quality
bash

# Backend linting

cd backend
npm run lint
npm run format

# Frontend linting

cd frontend
npm run lint
npm run format
Commit Convention
feat: New feature

fix: Bug fix

docs: Documentation

style: Code style changes

refactor: Code refactoring

test: Adding tests

chore: Maintenance tasks

🛠️ Troubleshooting
Common Issues

1. MongoDB Connection Failed
   bash

# Check MongoDB service

sudo service mongod status

# Restart MongoDB

sudo service mongod restart

# Check connection string in .env

2. FFmpeg Not Found
   bash

# Check FFmpeg installation

ffmpeg -version

# Add to PATH or set path in code

# Update videoProcessor.js with correct path

3. CORS Errors
   javascript
   // In backend/.env
   CORS_ORIGIN=http://localhost:3000

// Restart backend after change 4. File Upload Issues
Check file size limits

Verify file type permissions

Check uploads folder permissions

Ensure disk space availability

5. Socket.io Connection Issues
   Check Socket.io server is running

Verify CORS settings

Check authentication token

Monitor browser console for errors

📈 Performance Optimization
Backend Optimization
Database indexing

Query optimization

Connection pooling

File streaming instead of buffering

Redis caching (optional)

Frontend Optimization
Code splitting

Lazy loading

Image optimization

Bundle optimization

Service workers (PWA)

Video Processing Optimization
Parallel processing

Queue management

Resource limiting

Progress batching

🔮 Future Enhancements
Planned Features
Cloud Storage Integration

AWS S3 for video storage

CDN for global delivery

Automatic backup

Advanced Sensitivity Analysis

ML-based content detection

Custom sensitivity rules

Batch processing

User Management

Invite system

Team collaboration

Advanced permissions

Analytics Dashboard

Usage statistics

Performance metrics

Custom reports

Mobile Application

React Native app

Offline viewing

Push notifications

Technical Improvements
Microservices architecture

Kubernetes deployment

Advanced monitoring

Automated testing

CI/CD pipeline

🤝 Contributing
Fork the repository

Create a feature branch

Make your changes

Add tests

Submit a pull request

Development Setup
bash

# Fork and clone

git clone https://github.com/yourusername/video-sensitivity-platform.git

# Create development branch

git checkout -b dev

# Install dependencies

cd backend && npm install
cd ../frontend && npm install

# Start development servers

npm run dev:all
Code Review Process
PR description with changes

Code review by maintainers

Automated testing

Manual testing

Merge to main branch

🙏 Acknowledgments
Express.js team for the amazing framework

MongoDB for the database solution

React team for the frontend library

FFmpeg for video processing capabilities

Socket.io for real-time communication

Tailwind CSS for styling framework

📞 Support
For support, email: sunnyraj01000@gmail.com or create an issue in the GitHub repository.

Community
GitHub Discussions for Q&A

Discord community channel

Stack Overflow tag: video-sensitivity-platform
