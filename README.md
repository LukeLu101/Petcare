# PetCare

PetCare is a productivity mobile application (React Native + Expo) with a Node.js/Express backend using MySQL. It demonstrates authentication (bcrypt + JWT), CRUD operations, server API proxying to third-party services, and persistent accessibility settings.

## Features
- Splash screen with logo
- Login / Signup (passwords hashed)
- Pet CRUD: create, list, update, delete (GET, POST, PUT, DELETE)
- Tasks (per pet): demonstrates each HTTP method for tasks management
- About view with open-source license notes
- Settings (font size) persisted between app launches using AsyncStorage
- Swagger API documentation at /api/docs
- Server-side proxy for third-party breed data

## Tech stack
Client: Expo (React Native), react-router-native, AsyncStorage  
Server: Node.js, Express, Sequelize (MySQL), bcrypt, jsonwebtoken, swagger-jsdoc, swagger-ui-express

## Setup - Server
1. Install dependencies:
   cd server
   cp .env.example .env
   fill .env values (DB credentials, JWT_SECRET)
   npm install

2. Create MySQL database and run:
   - Use migrations/init.sql to create database (or create manually).
   - The server currently uses sequelize.sync() for schema creation.

3. Start server:
   npm run dev
   Server will run on port specified in .env (default 3000).

4. Open Swagger docs at:
   http://localhost:3000/api/docs

## Setup - Client (Expo)
1. Install dependencies:
   cd client
   npm install

2. Configure API base:
   Edit client/src/utils/api.js and replace YOUR_SERVER_HOST with your machine IP or server host (e.g. 192.168.1.10). For local testing with Expo Go, use your computer LAN IP.

3. Run client:
   npm start
   Then open in Expo Go on your phone or simulator.

## Build / Download
- Use Expo Go for development/testing.
- For a downloadable APK / IPA, use Expo Application Services (EAS):
  https://docs.expo.dev/eas/

## Security & Notes
- Do NOT commit .env with secrets.
- Passwords stored hashed (bcrypt).
- Server must be the only client facing third-party APIs.

## License
This project is released under the MIT License.