const Product = require('../models/Products');

// @desc    Get all products with search, filter, price range & sort
// @route   GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const { search, category, productType, minPrice, maxPrice, sort } = req.query;

    const query = {};

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    if (productType && productType !== 'All') {
      query.productType = productType;
    }

    if (sort === 'latest') {
      query.isNewArrival = true;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };

    const products = await Product.find(query).sort(sortOption);

    const priceScope = category && category !== 'All' ? { category } : {};
    const categoryProducts = await Product.find(priceScope).select('price');
    const prices = categoryProducts.map((p) => p.price);
    const priceRange = {
      min: prices.length ? Math.min(...prices) : 0,
      max: prices.length ? Math.max(...prices) : 0,
    };

    res.status(200).json({
      success: true,
      count: products.length,
      priceRange,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error fetching products',
      error: error.message,
    });
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.status(200).json({ success: true, product });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid product ID format' });
    }
    res.status(500).json({
      success: false,
      message: 'Server error fetching product',
      error: error.message,
    });
  }
};

// @desc    Create a product (Admin only)
// @route   POST /api/products
exports.createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      productType,
      imageUrl,
      stockQuantity,
      isTrending,
      isNewArrival,
      isBestSeller,
    } = req.body;

    if (!name || !description || price === undefined || !category || !imageUrl) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all required product fields',
      });
    }

    const product = await Product.create({
      name,
      description,
      price: Number(price),
      category,
      productType: productType || 'General',
      imageUrl,
      stockQuantity: Number(stockQuantity) || 0,
      isTrending: Boolean(isTrending),
      isNewArrival: Boolean(isNewArrival),
      isBestSeller: Boolean(isBestSeller),
    });

    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating product',
      error: error.message,
    });
  }
};

// @desc    Update a product (Admin only)
// @route   PUT /api/products/:id
exports.updateProduct = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (updateData.price !== undefined) updateData.price = Number(updateData.price);
    if (updateData.stockQuantity !== undefined) {
      updateData.stockQuantity = Number(updateData.stockQuantity);
    }
    if (updateData.isTrending !== undefined) updateData.isTrending = Boolean(updateData.isTrending);
    if (updateData.isNewArrival !== undefined) {
      updateData.isNewArrival = Boolean(updateData.isNewArrival);
    }
    if (updateData.isBestSeller !== undefined) {
      updateData.isBestSeller = Boolean(updateData.isBestSeller);
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating product',
      error: error.message,
    });
  }
};

// @desc    Delete a product (Admin only)
// @route   DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting product',
      error: error.message,
    });
  }
};

// @desc    Create a product review (1 review per customer per product)
// @route   POST /api/products/:id/reviews
exports.createProductReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    if (!rating || !comment || !comment.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please select a star rating and write a short review.',
      });
    }

    const numericRating = Number(rating);
    if (numericRating < 1 || numericRating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5 stars.',
      });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const alreadyReviewed = product.reviews.find(
      (r) => r.userId.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this product.',
      });
    }

    const review = {
      userId: req.user._id,
      name: req.user.name,
      rating: numericRating,
      comment: comment.trim(),
    };

    product.reviews.push(review);
    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) /
      product.reviews.length;

    await product.save();

    res.status(201).json({
      success: true,
      message: 'Thank you! Your review has been published.',
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error submitting review',
      error: error.message,
    });
  }
};

// @desc    Reply to a customer review (Admin only)
// @route   PUT /api/products/:id/reviews/:reviewId/reply
exports.replyToProductReview = async (req, res) => {
  try {
    const { replyText } = req.body;
    if (!replyText || !replyText.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Reply text cannot be empty.',
      });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const review = product.reviews.id(req.params.reviewId);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    review.adminReply = {
      text: replyText.trim(),
      repliedAt: new Date(),
    };

    await product.save();

    res.status(200).json({
      success: true,
      message: 'Admin reply saved.',
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error replying to review',
      error: error.message,
    });
  }
};