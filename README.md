
# DigiArch - Intelligent Archive Management

DigiArch is a full-stack web application for managing scanned PDF archives with AI-assisted metadata extraction and automated folder structuring.

## Tech Stack

- **Backend**: NestJS, MongoDB (Mongoose), Local Filesystem
- **Frontend**: Next.js (App Router), Tailwind CSS
- **AI**: Simple extraction service

## Prerequisites

- Node.js (v18+)
- MongoDB (running locally on `mongodb://localhost:27017` or configured in code)

## Installation

1. **Clone the repository** (if applicable)

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   npm run start:dev
   ```
   Backend runs on `http://localhost:3001`.
   Default Users:
   - Admin: `admin` / `admin123`
   - Manager: `manager` / `manager123`

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on `http://localhost:3000`.

## Features

- **Auth**: Role-based access (Admin, Archive Manager).
- **Upload**: Upload PDFs. System extracts First Name, Last Name, CIN from filename pattern `LastName_FirstName_CIN.pdf` or content.
- **Auto-Filing**: 
  - With CIN: `LastName_FirstName_CIN/Department/DocType/filename.pdf`
  - Without CIN: `Department/DocType_LastName_FirstName/filename.pdf`
- **Metadata**: JSON metadata sidecars generated automatically.
- **Search**: Filter by name, CIN, type.
- **History**: MongoDB tracks all uploads.

## Environment Variables

Currently configured with defaults for simplicity.
- Backend Port: 3001
- Mongo URI: `mongodb://localhost/digiarch`
- JWT Secret: `SECRET_KEY` (Change in `auth.module.ts` for prod)

## Architecture

- **SRP**: Services handle logic (Storage, Analysis, DB), Controllers handle routing.
- **Modular**: `AuthModule`, `UsersModule`, `DocumentsModule`.
- **DRY**: Reusable `StorageService` for all file ops.

