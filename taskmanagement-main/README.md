# TaskFlow - Task Management Application

A modern, dark-themed task management web application built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

### Authentication
- Secure user registration and login
- Session management with JWT tokens
- Password hashing and security

### Dashboard
- Clean, responsive dark theme UI with cyan accents
- Real-time task statistics:
  - Total tasks count
  - Completed tasks with completion rate
  - Tasks in progress
  - Pending tasks
  - Upcoming tasks (next 7 days)
  - Overdue tasks
- Personalized greeting based on time of day
- Priority tasks view showing most urgent items

### Task Management
- Create, edit, and delete tasks
- Task properties:
  - Title and description
  - Status: Pending, In Progress, Completed
  - Priority: Low, Medium, High
  - Category: Work, Study, Personal, Fitness, Other
  - Due date with deadline tracking
- Quick status updates
- Task completion tracking

### Advanced Features
- Multi-filter system:
  - Search by title/description
  - Filter by status
  - Filter by priority
  - Filter by category
- Automatic overdue detection
- Visual priority indicators
- Category icons
- Smooth animations and transitions
- Mobile-responsive design

## Setup Instructions

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Configure Supabase

1. Create a Supabase account at [supabase.com](https://supabase.com)
2. Create a new project
3. Copy your project URL and anon key from Project Settings > API
4. Update the `.env` file with your credentials:

\`\`\`env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
\`\`\`

### 3. Database Setup

The database schema is already created with the migration. The schema includes:

- **profiles table**: User profiles with email and name
- **tasks table**: Task data with all properties
- **Row Level Security (RLS)**: Ensures users can only access their own data
- **Indexes**: Optimized for fast queries
- **Triggers**: Automatic profile creation and timestamp updates

### 4. Run the Application

\`\`\`bash
npm run dev
\`\`\`

The application will open at `http://localhost:5173`

## Usage

1. **Sign Up**: Create a new account with email and password
2. **Dashboard**: View your task statistics and priority tasks
3. **All Tasks**: Access the complete task list with filtering options
4. **Create Task**: Click "New Task" to add a task with all properties
5. **Manage Tasks**: Edit, delete, or update task status directly from cards
6. **Filter & Search**: Use the advanced filtering to find specific tasks

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Build Tool**: Vite

## Design Features

- Full dark theme (#0d0d0d to #1a1a1a backgrounds)
- Card surfaces with #252525 color
- Cyan accent color (#06b6d4) for highlights
- Smooth hover animations and transitions
- Rounded edges and clean spacing
- Responsive layout for all screen sizes
- Loading states and error handling

## Security

- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Passwords stored as hashed values
- Secure session management
- Protected API routes
