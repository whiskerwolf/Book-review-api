// routes/reviews.js
const express = require('express');
const router = express.Router();

let reviews = [];

// POST - Add new review
router.post('/', (req, res) => {
  const { bookTitle, author, reviewText, rating, tags } = req.body;

  if (!bookTitle || !author || !reviewText || !rating) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const newReview = {
    id: Date.now(),
    bookTitle,
    author,
    reviewText,
    rating,
    tags: tags || [],
    createdAt: new Date()
  };

  reviews.push(newReview);
  res.status(201).json({ message: 'Review added successfully', review: newReview });
});

// GET - Fetch all reviews
router.get('/', (req, res) => {
  res.json(reviews);
});

// PUT - Update a review by ID
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { bookTitle, author, reviewText, rating, tags } = req.body;

  const reviewIndex = reviews.findIndex(r => r.id == id);
  if (reviewIndex === -1) {
    return res.status(404).json({ error: 'Review not found' });
  }

  reviews[reviewIndex] = {
    ...reviews[reviewIndex],
    bookTitle,
    author,
    reviewText,
    rating,
    tags: tags || [],
    updatedAt: new Date()
  };

  res.json({
    message: 'Review updated successfully',
    updatedReview: reviews[reviewIndex]
  });
});

// DELETE - Remove a review by ID
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const reviewIndex = reviews.findIndex(r => r.id == id);

  if (reviewIndex === -1) {
    return res.status(404).json({ error: 'Review not found' });
  }

  const deletedReview = reviews.splice(reviewIndex, 1);
  res.json({
    message: 'Review deleted successfully',
    deletedReview: deletedReview[0]
  });
});

module.exports = router;
