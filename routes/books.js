const express = require('express');
const Book = require('../models/Book');

const router = express.Router();

// Converte erros do Mongoose em respostas HTTP adequadas
function handleError(res, err) {
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((e) => e.message).join(', ');
    return res.status(400).json({ message });
  }
  if (err.name === 'CastError') return res.status(400).json({ message: 'ID inválido' });
  console.error(err);
  return res.status(500).json({ message: 'Erro interno do servidor' });
}

// CREATE
router.post('/', async (req, res) => {
  try {
    const { title, author, pages, status, rating } = req.body;
    const book = await Book.create({ title, author, pages, status, rating });
    res.status(201).json(book);
  } catch (err) {
    handleError(res, err);
  }
});

// READ (lista, com filtro opcional ?status=lido)
router.get('/', async (req, res) => {
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    const books = await Book.find(filter).sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    handleError(res, err);
  }
});

// READ (um livro)
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Livro não encontrado' });
    res.json(book);
  } catch (err) {
    handleError(res, err);
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const { title, author, pages, status, rating } = req.body;
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, pages, status, rating },
      { new: true, runValidators: true }
    );
    if (!book) return res.status(404).json({ message: 'Livro não encontrado' });
    res.json(book);
  } catch (err) {
    handleError(res, err);
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Livro não encontrado' });
    res.json({ message: 'Livro excluído' });
  } catch (err) {
    handleError(res, err);
  }
});

module.exports = router;
