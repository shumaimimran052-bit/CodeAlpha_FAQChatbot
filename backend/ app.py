from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import nltk
import string
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

nltk.download('punkt', quiet=True)
nltk.download('punkt_tab', quiet=True)
nltk.download('stopwords', quiet=True)
from nltk.corpus import stopwords

app = Flask(__name__)
CORS(app)

with open('faq_data.json', 'r') as f:
    faq_data = json.load(f)

faq_questions = [item['question'] for item in faq_data]
faq_answers = [item['answer'] for item in faq_data]

stop_words = set(stopwords.words('english'))

def preprocess(text):
    text = text.lower()
    text = text.translate(str.maketrans('', '', string.punctuation))
    tokens = nltk.word_tokenize(text)
    tokens = [t for t in tokens if t not in stop_words]
    return ' '.join(tokens)

processed_questions = [preprocess(q) for q in faq_questions]

@app.route('/chat', methods=['POST'])
def chat():
    data = request.get_json()
    user_question = data.get('question', '').strip()

    if not user_question:
        return jsonify({'answer': 'Please ask a question.'})

    processed_input = preprocess(user_question)

    vectorizer = TfidfVectorizer()
    all_texts = processed_questions + [processed_input]
    tfidf_matrix = vectorizer.fit_transform(all_texts)

    user_vector = tfidf_matrix[-1]
    faq_vectors = tfidf_matrix[:-1]

    similarities = cosine_similarity(user_vector, faq_vectors)[0]
    best_idx = int(np.argmax(similarities))
    best_score = similarities[best_idx]

    if best_score < 0.1:
        answer = "Sorry, I couldn't find a relevant answer. Try rephrasing your question."
    else:
        answer = faq_answers[best_idx]

    return jsonify({
        'answer': answer,
        'matched_question': faq_questions[best_idx],
        'confidence': round(float(best_score), 3)
    })

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'faqs_loaded': len(faq_data)})

if __name__ == '__main__':
    app.run(debug=True, port=5000)