import mongoose from 'mongoose';

const CategorySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title for this category'],
    maxlength: [60, 'Title cannot be more than 60 characters']
  },
  slug: {
    type: String,
    required: [true, 'Please provide a slug for this category'],
    unique: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a description']
  },
  image: {
    type: String,
    required: [true, 'Please provide an image URL']
  }
}, {
  timestamps: true
});

export default mongoose.models.Category || mongoose.model('Category', CategorySchema); 