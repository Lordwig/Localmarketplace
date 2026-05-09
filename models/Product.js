const mongoose = require('mongoose');
const slugify = require('slugify');  // make sure to install: npm install slugify

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      unique: true,
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters']
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative']
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      enum: {
        values: ['Books', 'Electronics', 'Clothes', 'Uncategorized'],
        message: 'Category must be one of: Books, Electronics, Clothes, Uncategorized'
      },
      trim: true
    },
    seller: {
      type: String,
      required: [true, 'Seller name is required'],
      trim: true
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [0, 'Quantity cannot be negative'],
      default: 0
    },
    description: {
      type: String,
      trim: true,
      required: [true, 'Description is required'],
      maxlength: [50, 'Description cannot exceed 50 characters']
    },
    image: {
      type: String,
      default: 'default.jpg'
    },
    organic: {
      type: Boolean,
      default: false
    },
    from: {
      type: String,
      trim: true
    },
    nutrients: {
      type: String,
      trim: true
    },
    postedDate: {
      type: Date,
      default: Date.now
    },
    productSlug: {
      type: String,
      unique: true
    },
    premiumProducts: {
      type: Boolean,
      default: false
    },
    priceDiscount: {
      type: Number,
      validate: {
        validator: function(val) {
          // Custom validator: discount must be less than price
          return val < this.price;
        },
        message: 'Discount ({VALUE}) must be below the regular price'
      }
    }
  },
  {
    id: false,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    timestamps: true   // automatically adds createdAt and updatedAt
  }
);

// Virtual property: days since posted
productSchema.virtual('daysPosted').get(function() {
  if (!this.postedDate) return null;
  const now = new Date();
  const posted = new Date(this.postedDate);
  const diffTime = Math.abs(now - posted);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Pre‑save middleware: create slug from name (uppercase)
productSchema.pre('save', function(next) {
  if (this.name) {
    const slug = slugify(this.name, { lower: true });
    this.productSlug = slug.toUpperCase();
  }
  next();
});

// Query middleware: exclude premium products by default (for all find queries)
productSchema.pre(/^find/, function(next) {
  this.where({ premiumProducts: false });
  next();
});

// Aggregate middleware: also exclude premium products
productSchema.pre('aggregate', function(next) {
  this.pipeline().unshift({ $match: { premiumProducts: false } });
  next();
});

module.exports = mongoose.model('Product', productSchema);