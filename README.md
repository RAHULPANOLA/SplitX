# SplitSmart

SplitSmart is a modern, production-quality Expense Splitter web application built with Next.js (Frontend) and NestJS (Backend). 
It allows users to track balances, manage groups, and split bills using various methods (Equal, Exact, Percentage, Shares).

## Features

- **No Database Needed:** All application data is stored purely in Browser Local Storage!
- **Business Logic API:** The backend is built with NestJS to serve highly tested calculations for expense splitting and debt simplification algorithms.
- **Modern Fintech UI:** Developed using Tailwind CSS, Shadcn UI, and Framer Motion.
- **Advanced Splitting:** Supports equal splits, exact amounts, percentages, and share-based splits.

## Getting Started

### Prerequisites
- Node.js >= 18
- npm

### Running the Backend (NestJS)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the NestJS server:
   ```bash
   npm run start:dev
   ```
The backend API will run on `http://localhost:3001` (and exposes Swagger docs at `http://localhost:3001/api`).

### Running the Frontend (Next.js)

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
The application will be accessible at `http://localhost:3000`.

## Tech Stack
- **Frontend:** Next.js 15, TypeScript, Tailwind CSS, Shadcn UI, Zustand, Recharts.
- **Backend:** NestJS, Class Validator, Swagger.
