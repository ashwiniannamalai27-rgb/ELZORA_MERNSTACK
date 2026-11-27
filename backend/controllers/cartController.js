const Cart = require('../models/Cart');
const Product = require('../models/Products');

// Helper to populate product details in cart
const getPopulatedCart = async (userId) => {
  let cart = await Cart.findOne({ userId }).populate(
    'items.productId',
    'name price imageUrl stockQuantity category'
  );

  if (!cart) {
    cart = await Cart.create({ userId, items: [] });
  }

  // Filter out any deleted products and persist cleanup if needed
  const validItems = cart.items.filter((item) => item.productId !== null);
  if (validItems.length !== cart.items.length) {
    cart.items = validItems;
    await cart.save();
  }

  return cart;
};

// @desc    Get current customer's cart
// @route   GET /api/cart
exports.getCart = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'User not authenticated' });
    }

    const cart = await getPopulatedCart(userId);
    res.status(200).json({ success: true, cart });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching cart', error: error.message });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart/items
exports.addItemToCart = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id;
    const { productId, quantity = 1 } = req.body;
    const qty = Number(quantity);

    if (!productId || qty < 1) {
      return res.status(400).json({ success: false, message: 'Valid productId and quantity are required' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (product.stockQuantity < qty) {
      return res.status(400).json({ success: false, message: `Only ${product.stockQuantity} units available in stock` });
    }

    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const existingIndex = cart.items.findIndex((item) => item.productId.toString() === productId);

    if (existingIndex > -1) {
      const newQty = cart.items[existingIndex].quantity + qty;
      if (newQty > product.stockQuantity) {
        return res.status(400).json({ success: false, message: `Cannot exceed available stock (${product.stockQuantity})` });
      }
      cart.items[existingIndex].quantity = newQty;
    } else {
      cart.items.push({ productId, quantity: qty });
    }

    await cart.save();
    const populatedCart = await getPopulatedCart(userId);
    res.status(200).json({ success: true, message: 'Added to cart', cart: populatedCart });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error adding item to cart', error: error.message });
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/items/:productId
exports.updateCartItem = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id;
    const { quantity } = req.body;
    const qty = Number(quantity);
    const { productId } = req.params;

    if (qty < 1) {
      return res.status(400).json({ success: false, message: 'Quantity must be at least 1' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (qty > product.stockQuantity) {
      return res.status(400).json({ success: false, message: `Only ${product.stockQuantity} units in stock` });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    const item = cart.items.find((i) => i.productId.toString() === productId);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found in cart' });
    }

    item.quantity = qty;
    await cart.save();

    const populatedCart = await getPopulatedCart(userId);
    res.status(200).json({ success: true, cart: populatedCart });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating cart', error: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/items/:productId
exports.removeCartItem = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id;
    const { productId } = req.params;

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    cart.items = cart.items.filter((item) => item.productId.toString() !== productId);
    await cart.save();

    const populatedCart = await getPopulatedCart(userId);
    res.status(200).json({ success: true, cart: populatedCart });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error removing item', error: error.message });
  }
};