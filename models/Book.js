const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Título é obrigatório'], trim: true },
    author: { type: String, required: [true, 'Autor é obrigatório'], trim: true },
    pages: { type: Number, required: [true, 'Páginas é obrigatório'], min: [1, 'Páginas deve ser maior que 0'] },
    status: {
      type: String,
      enum: { values: ['quero_ler', 'lendo', 'lido'], message: 'Status inválido' },
      default: 'quero_ler',
    },
    rating: { type: Number, min: 0, max: 5, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
