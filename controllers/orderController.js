const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');

// POST /orders — Place Order
exports.placeOrder = async (req, res) => {
  try {
    const { items, note } = req.body;

    // items is expected as an array of { menuItemId, quantity }
    if (!items || !Array.isArray(items) || items.length === 0) {
      req.flash('error', 'Please add at least one item to your order');
      return res.redirect('/');
    }

    const orderItems = [];
    let totalPrice = 0;

    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItemId);
      if (!menuItem || !menuItem.isAvailable) {
        req.flash('error', `Item "${menuItem ? menuItem.name : 'Unknown'}" is not available`);
        return res.redirect('/');
      }

      const quantity = parseInt(item.quantity) || 1;

      orderItems.push({
        menuItem: menuItem._id,
        quantity,
        price: menuItem.price
      });

      totalPrice += menuItem.price * quantity;
    }

    const order = new Order({
      user: req.user.id,
      items: orderItems,
      totalPrice,
      note: note || ''
    });

    await order.save();

    req.flash('success', 'Order placed successfully!');
    res.redirect('/orders/my');
  } catch (err) {
    console.error('Place order error:', err);
    req.flash('error', 'Could not place order. Please try again.');
    res.redirect('/');
  }
};

// GET /orders/my — Customer's Orders
exports.myOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 });

    res.render('customer/myOrders', { title: 'My Orders', orders });
  } catch (err) {
    console.error('My orders error:', err);
    req.flash('error', 'Could not load your orders');
    res.redirect('/');
  }
};
