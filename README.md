@"
# CodeAlpha_FAQChatbot

An AI-powered FAQ Chatbot built for the CodeAlpha Internship Program (Task 2 - Artificial Intelligence Domain). The chatbot uses NLP and TF-IDF cosine similarity to match user questions with the most relevant FAQ answer from a dataset of 20 AI-related Q&A pairs.

## Live Preview

- Landing page with interactive 3D Spline robot scene and spotlight effect
- Animated chat UI with smooth framer-motion transitions
- Quick suggestion buttons for common questions
- Real-time AI-powered question matching with NLP preprocessing

## Tech Stack

### Frontend
- React + Vite (JavaScript)
- Tailwind CSS v4
- Framer Motion (animations)
- Spline 3D (interactive robot scene)
- Lucide React (icons)

### Backend
- Python + Flask
- NLTK (tokenization, stopword removal)
- Scikit-learn (TF-IDF Vectorizer + Cosine Similarity)
- NumPy
- Flask-CORS

## How It Works

1. User types any question in the chat input
2. React frontend sends a POST request to Flask backend at /chat
3. NLTK preprocesses the text (lowercase, punctuation removal, tokenization, stopword removal)
4. Keyword mapping handles abbreviations like ML, AI, NLP, DL, GPT
5. TF-IDF vectorizer converts text into numerical vectors
6. Cosine similarity finds the closest matching FAQ from the dataset
7. Best matching answer is returned as JSON and displayed in the chat

## Project Structure

CodeAlpha_FAQChatbot/
├── backend/
│   ├── app.py                         Flask API with NLP similarity engine
│   └── faq_data.json                  FAQ dataset with 20 AI topic Q&A pairs
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── package.json
    └── src/
        ├── App.jsx                    Main app with landing and chat pages
        ├── index.css                  Tailwind + spotlight animation
        ├── main.jsx
        ├── lib/
        │   └── utils.js               cn() utility for Tailwind class merging
        └── components/
            └── ui/
                ├── animated-ai-chat.jsx   Animated chat input component
                ├── splite.jsx             3D Spline scene component
                ├── spotlight.jsx          Spotlight SVG effect
                └── card.jsx              Card wrapper component

## FAQ Topics Covered

- Artificial Intelligence (AI)
- Machine Learning (ML)
- Deep Learning (DL)
- Neural Networks
- Natural Language Processing (NLP)
- Computer Vision
- Supervised Learning
- Unsupervised Learning
- Reinforcement Learning
- Overfitting
- Large Language Models (LLMs)
- GPT
- Datasets and Training Sets
- Accuracy in ML
- Chatbots
- Data Science
- Recommendation Systems
- Transfer Learning

## Getting Started

### Prerequisites
- Python 3.x
- Node.js 18+

### Backend Setup

cd backend
pip install flask flask-cors scikit-learn nltk numpy
python app.py

Backend runs on http://localhost:5000

### Frontend Setup

cd frontend
npm install
npm run dev

Frontend runs on http://localhost:5173

### Usage

1. Open http://localhost:5173 in your browser
2. Click Start Chatting on the landing page
3. Type any AI-related question or use the quick suggestion buttons
4. The chatbot will find and return the most relevant answer

## API Endpoints

POST /chat
Request:  { "question": "What is machine learning?" }
Response: { "answer": "...", "matched_question": "...", "confidence": 0.87 }

GET /health
Response: { "status": "ok", "faqs_loaded": 20 }

## Intern Details

- Name: Shumaim Imran
- Student ID: CA/DF1/106923
- Domain: Artificial Intelligence
- Duration: 1st June 2026 to 30th June 2026
- Organization: CodeAlpha

## Links

- GitHub Repository: https://github.com/shumaimimran052-bit/CodeAlpha_FAQChatbot
- CodeAlpha Website: https://www.codealpha.tech
"@ | Out-File -FilePath "C:\Users\shuma\Desktop\CodeAlpha\README.md" -Encoding utf8
