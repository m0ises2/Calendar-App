# Calendar Countdown

A real-time countdown timer to your next Google Calendar meeting. Displays a large HH:MM:SS countdown with full meeting details underneath, including title, time, description, location, meeting link, and attendees.

## Features

- **Real-time countdown** to your next meeting, updating every second
- **In Progress banner** when a meeting is currently happening, with countdown to the next one
- **Full meeting details**: title, time range, description, location, video call link (Google Meet/Zoom), and attendees with response status
- **Auto-refresh**: polls Google Calendar every 2 minutes for changes
- **Dark/light theme** toggle, persisted across sessions
- **Google OAuth** sign-in with automatic token refresh

## Tech Stack

- Next.js 16 (App Router, TypeScript)
- NextAuth.js v5 (Google OAuth)
- Tailwind CSS v4
- Google Calendar REST API

## Prerequisites

- Node.js 20+
- A Google Cloud project with OAuth credentials

## Google Cloud Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/) and create a new project
2. Navigate to **APIs & Services > Library**, search for **Google Calendar API**, and click **Enable**
3. Navigate to **APIs & Services > OAuth consent screen**:
   - Choose **External** user type
   - Fill in the app name (e.g., "Calendar Countdown"), support email, and developer contact
   - On the **Scopes** page, add `https://www.googleapis.com/auth/calendar.readonly`
   - On the **Test users** page, add your Google email address
4. Navigate to **APIs & Services > Credentials** and click **Create Credentials > OAuth client ID**:
   - Application type: **Web application**
   - Authorized JavaScript origins: `http://localhost:3000`
   - Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
5. Copy the **Client ID** and **Client Secret**

## Installation

```bash
npm install
```

## Configuration

Create a `.env.local` file in the project root:

```env
AUTH_SECRET=<generate with: openssl rand -base64 32>
AUTH_GOOGLE_ID=<your Google OAuth Client ID>
AUTH_GOOGLE_SECRET=<your Google OAuth Client Secret>
```

## Running

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Click "Sign in with Google" to authorize calendar access and see the countdown to your next meeting.

## Build

```bash
npm run build
npm start
```
