# J.A.R.V.I.S — Personal AI Assistant

<p align="center">
  <strong>Just A Rather Very Intelligent System</strong>
</p>

<p align="center">
  A modern AI-powered web experience inspired by the futuristic J.A.R.V.I.S interface.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-Enabled-3178C6?style=for-the-badge&logo=typescript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss" />
</p>

---


<p align="center">
  <a href="https://github.com/sponsors/selimstone">
    <img src="https://img.shields.io/badge/Sponsor-Selim%20on%20GitHub-ea4aaa?style=for-the-badge&logo=githubsponsors&logoColor=white" alt="Sponsor on GitHub" />
  </a>
</p>

## Overview

J.A.R.V.I.S is a modern personal AI assistant web application designed to deliver an immersive and futuristic user experience.

Inspired by the intelligent assistant from the Iron Man universe, this project combines a cinematic interface, animated AI core, and an interactive AI-powered chat system.

The goal is to create a clean, responsive, and visually advanced environment for interacting with artificial intelligence.

## Features

- **AI-Powered Chat:** Interactive conversations powered by OpenRouter.
- **Animated AI Core:** A futuristic energy core with dynamic visual effects.
- **Modern Interface:** Dark-themed design with blue, cyan, and purple accents.
- **Responsive Design:** Optimized for desktop and mobile devices.
- **Real-Time Interaction:** Smooth messaging experience with loading indicators.
- **Secure API Integration:** AI requests are handled through a server-side API route.
- **Interactive Chat Widget:** Floating assistant button with an expandable chat interface.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Web application framework |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| OpenRouter API | AI model integration |

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/selimstone/jarvis-web.git
```

### 2. Navigate to the project

```bash
cd jarvis-web
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=openai/gpt-4o-mini
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Replace `your_openrouter_api_key` with your own OpenRouter API key.

**Important:** Never share or commit your API key.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

To create a production build:

```bash
npm run build
```

To run the production server:

```bash
npm run start
```

## Project Structure

```text
jarvis-web/
├── public/
├── src/
│   └── app/
│       ├── api/
│       │   └── chat/
│       │       └── route.ts
│       ├── page.tsx
│       ├── layout.tsx
│       └── globals.css
├── .env.local
├── package.json
├── tsconfig.json
└── README.md
```

## AI Integration

J.A.R.V.I.S communicates with AI models through the OpenRouter API.

The chat interface sends messages to a server-side Next.js API route, which processes the request and returns the assistant's response.

This architecture keeps the API key on the server rather than exposing it in the browser.

## Developer

**Selim Aktaş**

Creator and developer of the J.A.R.V.I.S Web project.

- GitHub: [@selimstone](https://github.com/selimstone)
- Repository: [JARVIS Web](https://github.com/selimstone/jarvis-web)

## License

This project is currently published without a specified open-source license. All rights reserved by the author unless otherwise stated.

---

<p align="center">
  <strong>J.A.R.V.I.S</strong>
  <br />
  <em>Intelligence. Innovation. Interaction.</em>
</p>