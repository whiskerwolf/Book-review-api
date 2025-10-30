# 📚 Advanced Book Review API

A secure Node.js + Express backend API that allows authenticated users to submit new book reviews.

## 🚀 Setup Instructions

1. Clone or unzip the folder.
2. Run `npm install` to install dependencies.
3. Copy `.env.example` to `.env` and set your `API_KEY`.
4. Start the server:
   ```bash
   npm start
   ```

## 🧠 Endpoint

**POST /api/reviews**  
Add a new book review (requires API key).

### Headers
```
x-api-key: your_api_key_here
Content-Type: application/json
```

### Body
```json
{
  "bookTitle": "The Hobbit",
  "author": "J.R.R. Tolkien",
  "reviewText": "Amazing read",
  "rating": 5,
  "tags": ["fantasy"]
}
```

### Response
```json
{
  "message": "Review added successfully",
  "review": { ... }
}
```

