const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true,
      minlength: [2, 'Title must be at least 2 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    meta: {
      type: String,
      trim: true,
      default: '',
      maxlength: [200, 'Short description cannot exceed 200 characters'],
    },
    desc: {
      type: String,
      trim: true,
      default: '',
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    badge: {
      type: String,
      trim: true,
      default: 'New',
      maxlength: [40, 'Badge label cannot exceed 40 characters'],
    },
    imageUrl: {
      type: String,
      trim: true,
      default: '',
    },
    techs: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 20,
        message: 'A product cannot list more than 20 technologies',
      },
    },
  },
  {
    timestamps: true,
  }
);

productSchema.index({ createdAt: -1 });
productSchema.index({ title: 1 });      

module.exports = mongoose.model('Product', productSchema);
