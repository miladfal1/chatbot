## Rasa Chatbot Project

### Requirements
- Python 3.9+
- Node.js 18+
- Rasa 3.x

### Setup
```bash
# Backend
npm install

# Rasa
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

rasa train
rasa run actions
rasa shell
