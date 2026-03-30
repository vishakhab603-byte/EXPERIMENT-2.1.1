const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Electronics', 'Clothing', 'Food', 'Books', 'Other'],
        message: '{VALUE} is not a valid category',
      },
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }          // adds createdAt and updatedAt automatically
);

// Custom instance method: get a formatted price string
productSchema.methods.formattedPrice = function () {
  return `$${this.price.toFixed(2)}`;
};

// Static method: find products by category
productSchema.statics.findByCategory = function (category) {
  return this.find({ category });
};

// Virtual: label combining name + category
productSchema.virtual('label').get(function () {
  return `${this.name} (${this.category})`;
});

module.exports = mongoose.model('Product', productSchema);
