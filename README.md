# Campus Notes Hub

Campus Notes Hub is a full-stack MERN document-sharing platform where students can upload, search, browse, download, and manage academic study materials such as lecture notes, question papers, and study guides.

## Features

- JWT-based authentication with role-aware access control
- Student and admin roles
- Document uploads using `multer` with file type and size validation
- Browse, search, filter, preview, and download documents
- Delete your own uploads as a student, or any upload as an admin
- Admin user management
- Responsive React UI with Tailwind CSS and toast notifications
- Recent uploads section, pagination, profile page, and dark mode toggle

## Project Structure

```text
backend/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── uploads/
├── package.json
└── server.js

frontend/src/
├── components/
├── context/
├── pages/
├── routes/
├── services/
├── App.jsx
└── main.jsx
```

## Backend Setup

1. Open a terminal in `backend/`.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file from `.env.example`:

   ```bash
   cp .env.example .env
   ```

4. Update these variables in `backend/.env`:

   ```env
   PORT=5001
   MONGO_URI=mongodb://127.0.0.1:27017/campus-notes-hub
   JWT_SECRET=your_super_secret_jwt_key
   CLIENT_URL=http://localhost:5173
   ```

5. Start the backend server:

   ```bash
   npm run dev
   ```

## Frontend Setup

1. Open a second terminal in `frontend/`.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file from `.env.example`:

   ```bash
   cp .env.example .env
   ```

4. Update values if your API host is different:

   ```env
   VITE_API_BASE_URL=http://localhost:5001/api
   VITE_FILE_BASE_URL=http://localhost:5001
   ```

5. Start the frontend:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:5173`.

## API Endpoints

### Auth Routes

- `POST /api/auth/register`
- `POST /api/auth/login`

### Document Routes

- `POST /api/docs/upload`
- `GET /api/docs`
- `GET /api/docs/:id`
- `DELETE /api/docs/:id`

### User Routes

- `GET /api/users`
- `DELETE /api/users/:id`

## Default Flow

1. Register as a student user.
2. Log in to receive a JWT token stored in `localStorage`.
3. Upload study materials from the dashboard.
4. Browse and download documents from the shared library.
5. Use admin routes for moderation and user management.

## Notes

- Files are stored locally in `backend/uploads/`.
- Public file preview/download URLs are served from `/uploads`.
- To create an admin manually, update a user's `role` field to `admin` in MongoDB.
- The current implementation keeps uploaded content approved by default. If you want an approval workflow later, the `status` field is already present on documents.
