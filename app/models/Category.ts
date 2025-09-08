import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Название категории обязательно'],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  slug: {
    type: String,
    required: [true, 'Slug обязателен'],
    unique: true,
    trim: true,
  },
  image: {
    type: String,
    required: [true, 'Изображение обязательно'],
  },
}, {
  timestamps: true,
});

// Проверяем, не зарегистрирована ли уже модель
const Category = mongoose.models.Category || mongoose.model('Category', categorySchema);

export default Category; 