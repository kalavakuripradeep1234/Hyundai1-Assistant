# Hyundai Automotive AI Assistant (RAG)

An AI-powered automotive assistant that helps users explore Hyundai vehicle information by answering questions using uploaded Hyundai PDF brochures.

## 🌐 Live Demo

[Hyundai Assistant – Live Application](https://magical-platypus-5278d8.netlify.app/)

## 🚀 Project Overview

Hyundai Automotive AI Assistant is a Retrieval-Augmented Generation (RAG) application designed to provide accurate, brochure-based information about Hyundai vehicles.

Users can upload vehicle brochures, and the AI assistant retrieves relevant information from those documents to answer questions.

The application is designed to avoid unsupported answers by grounding responses in the uploaded brochure content.

## ✨ Key Features

- User registration and login
- Upload and manage Hyundai PDF brochures
- Extract text from uploaded PDF documents
- Generate embeddings for document content
- Perform semantic search using vector similarity
- AI-powered automotive question answering
- Vehicle information and comparison
- Context-based responses with brochure source references

## 🛠️ Technology Stack

### Frontend
- Next.js
- React.js
- TypeScript
- Tailwind CSS

### Backend
- Next.js API Routes
- Node.js

### Database and Authentication
- Supabase
- PostgreSQL
- Supabase Authentication
- Supabase Storage
- pgvector

### AI and RAG
- Google Gemini API
- Gemini Embeddings (`gemini-embedding-001`)
- Gemini 2.5 Flash
- Retrieval-Augmented Generation (RAG)

### Other Libraries and Tools
- pdf-parse – PDF text extraction
- react-markdown – Markdown rendering
- remark-gfm – GitHub Flavored Markdown
- lucide-react – Icons
- Git and GitHub

## 🧠 RAG Architecture

1. **Document Upload:** Users upload Hyundai vehicle PDF brochures.
2. **Text Extraction:** PDF content is extracted using pdf-parse.
3. **Text Chunking:** Extracted content is divided into smaller chunks.
4. **Embedding Generation:** Gemini converts text chunks into vector embeddings.
5. **Vector Storage:** Embeddings are stored in Supabase PostgreSQL using pgvector.
6. **Semantic Retrieval:** Relevant document chunks are retrieved based on the user's question.
7. **AI Response:** Gemini generates an answer using the retrieved brochure information.
8. **Source Reference:** Responses include brochure source references.

## 🏗️ Project Architecture

- Next.js App Router – Application interface and API routes
- `/api/documents/upload` – PDF upload and indexing
- `/api/chat` – AI chat and RAG retrieval
- Supabase – Authentication, storage and database
- Google Gemini – Embeddings and AI-generated responses

## ⚙️ Environment Variables

Configure the following variables in your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GEMINI_API_KEY=
```

**Important:** Never upload real API keys or secret credentials to GitHub.

## 💻 Local Setup

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/hyundai-ai-assistant.git
```

Navigate into the project:

```bash
cd hyundai-ai-assistant
```

Install dependencies:

```bash
npm install
```

Configure your `.env.local` file with the required credentials.

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## 🎯 Project Objective

To develop an intelligent automotive assistant that uses Retrieval-Augmented Generation to provide reliable Hyundai vehicle information from official PDF brochures, making vehicle research and comparison easier for customers.

## 👨‍💻 Developer

**Pradeep**

https://github.com/kalavakuripradeep1234/Hyundai1-Assistant

## 📄 License

This project is developed for educational and demonstration purposes.
