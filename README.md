# Anonymous Feedback Portal - Backend Documentation

## Overview
The Anonymous Feedback Portal is a web application designed for colleges to collect and manage anonymous feedback from students. This backend service is built using Node.js and TypeScript, utilizing Express for routing and MongoDB for data storage.

## Project Structure
The backend is organized into several key directories:

- **src**: Contains the main application code.
  - **config**: Configuration files for the application.
  - **controllers**: Logic for handling requests and responses.
  - **middleware**: Custom middleware for request handling.
  - **models**: Database schemas for MongoDB.
  - **routes**: API endpoint definitions.
  - **services**: Business logic for handling operations.
  - **utils**: Utility functions, including validators.
  - **types**: TypeScript type definitions.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- MongoDB (local or cloud instance)
- TypeScript

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd anonymous-feedback-portal/server
   ```

2. Install dependencies:
   ```
   npm install
   ```

### Configuration
- Update the configuration settings in `src/config/default.ts` to include your MongoDB connection string and any other necessary environment variables.

### Running the Application
To start the server, run:
```
npm run start
```
For development mode with hot reloading, use:
```
npm run dev
```

### Testing
To run tests, use:
```
npm run test
```

## API Endpoints
- **Feedback Routes**: 
  - `POST /api/feedback`: Submit feedback.
  - `GET /api/feedback`: Retrieve feedback.

- **Auth Routes**:
  - `POST /api/auth/login`: Admin login.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.