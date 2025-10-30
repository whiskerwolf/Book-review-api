// routes/reviews.js
const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const dataPath = path.join(__dirname, '../data/reviews.json');

// ✅ Ensure data folder exists
const dataDir = path.join(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// ✅ POST - Add a new book review
router.post('/', (req, res) => {
  try {
    const { bookTitle, author, reviewText, rating, tags } = req.body;

    // Validation
    if (!bookTitle || !author || !reviewText || !rating) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Read existing data or initialize empty array
    let reviews = [];
    if (fs.existsSync(dataPath)) {
      const fileData = fs.readFileSync(dataPath, 'utf-8');
      reviews = JSON.parse(fileData || '[]');
    }

    // Create new review
    const newReview = {
      id: Date.now(),
      bookTitle,
      author,
      reviewText,
      rating: Number(rating),
      tags: tags || [],
      createdAt: new Date().toISOString(),
    };

    // Add new review to list
    reviews.push(newReview);

    // Save updated reviews
    fs.writeFileSync(dataPath, JSON.stringify(reviews, null, 2));

    res.status(201).json({
      message: 'Review added successfully!',
      review: newReview,
    });
  } catch (err) {
    console.error('Error adding review:', err);
    res.status(500).json({ error: 'Failed to add review' });
  }
});

// ✅ GET - Fetch all reviews with optional filters and sorting
router.get('/', (req, res) => {
  try {
    if (!fs.existsSync(dataPath)) {
      return res.json([]);
    }

    const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8')) || [];
    let filtered = [...data];

    const { author, rating, sort } = req.query;

    // Optional filtering
    if (author)
      filtered = filtered.filter((r) =>
        r.author.toLowerCase().includes(author.toLowerCase())
      );
    if (rating)
      filtered = filtered.filter((r) => r.rating === Number(rating));

    // Optional sorting
    if (sort) {
      const [key, order] = sort.split(':');
      filtered.sort((a, b) => {
        const result = a[key] > b[key] ? 1 : -1;
        return order === 'desc' ? -result : result;
      });
    }

    res.json(filtered);
  } catch (err) {
    console.error('Error fetching reviews:', err);
    res.status(500).json({ error: 'Failed to load reviews' });
  }
});

module.exports = router;
