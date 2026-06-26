# White Devil Bot

A cybersecurity education chatbot powered by AI. This application provides an educational platform for learning about cybersecurity concepts, threats, defenses, and best practices.

## Features

- AI-powered chat interface for cybersecurity education
- Matrix-style animated background
- Real-time chat with typing indicators
- Copy response functionality
- Responsive design for all devices
- Dark cybersecurity-themed UI

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite
- Tailwind CSS
- Lucide React icons
- Supabase client for edge functions

### Backend
- FastAPI (Python) - standalone backend option
- Supabase Edge Functions (Deno) - serverless backend

## Getting Started

### Prerequisites

1. Node.js 18+
2. An OpenRouter API key from [openrouter.ai](https://openrouter.ai)

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

For the backend, set:
```env
OPENROUTER_API_KEY=your_openrouter_api_key
MODEL=openai/gpt-3.5-turbo
```

### Installation

```bash
npm install
npm run dev
```

### Backend Setup

The Supabase Edge Function is already deployed. To add your OpenRouter API key, configure it in the Supabase dashboard under Edge Function secrets.

## Usage

1. Open the application in your browser
2. Ask any cybersecurity-related question
3. The AI will respond with educational content

### Example Questions

- "What is a phishing attack?"
- "How does encryption work?"
- "What is the CIA triad?"
- "How can I protect my passwords?"

## Important Note

This chatbot is designed for educational purposes only. It will:
- Only answer cybersecurity-related questions
- Refuse any requests for illegal activities
- Provide defensive and educational perspectives

## License

MIT
