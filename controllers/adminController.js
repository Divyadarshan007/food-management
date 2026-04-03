const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const User = require('../models/User');

// GET /admin — Dashboard
exports.dashboard = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: 'Pending' });
    const totalMenuItems = await MenuItem.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'customer' });

    const recentOrders = await Order.find()
      .populate('user', 'name email')
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 })
      .limit(5);

    res.render('admin/dashboard', {
      title: 'Admin Dashboard',
      totalOrders,
      pendingOrders,
      totalMenuItems,
      totalUsers,
      recentOrders
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    req.flash('error', 'Could not load dashboard');
    res.redirect('/');
  }
};

// GET /admin/menu — Menu Management Page
exports.getMenuPage = async (req, res) => {
  try {
    const menuItems = await MenuItem.find().sort({ category: 1, name: 1 });
    res.render('admin/menu', { title: 'Menu Management', menuItems });
  } catch (err) {
    console.error('Get menu page error:', err);
    req.flash('error', 'Could not load menu page');
    res.redirect('/admin');
  }
};

// POST /admin/menu — Add Menu Item
exports.addMenuItem = async (req, res) => {
  try {
    const { name, description, price, category, isAvailable } = req.body;

    const item = new MenuItem({
      name,
      description,
      price: parseFloat(price),
      category,
      isAvailable: isAvailable === 'on' || isAvailable === true
    });

    await item.save();
    req.flash('success', `"${item.name}" added to menu successfully`);
    res.redirect('/admin/menu');
  } catch (err) {
    console.error('Add menu item error:', err);
    req.flash('error', 'Could not add menu item. Check all fields.');
    res.redirect('/admin/menu');
  }
};

// GET /admin/menu/:id/edit — Edit Form
exports.getEditForm = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      req.flash('error', 'Menu item not found');
      return res.redirect('/admin/menu');
    }
    res.render('admin/menu-edit', { title: 'Edit Menu Item', item });
  } catch (err) {
    console.error('Get edit form error:', err);
    req.flash('error', 'Could not load edit form');
    res.redirect('/admin/menu');
  }
};

// PUT /admin/menu/:id — Update Menu Item
exports.updateMenuItem = async (req, res) => {
  try {
    const { name, description, price, category, isAvailable } = req.body;

    await MenuItem.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        price: parseFloat(price),
        category,
        isAvailable: isAvailable === 'on' || isAvailable === true
      },
      { new: true, runValidators: true }
    );

    req.flash('success', 'Menu item updated successfully');
    res.redirect('/admin/menu');
  } catch (err) {
    console.error('Update menu item error:', err);
    req.flash('error', 'Could not update menu item');
    res.redirect('/admin/menu');
  }
};

// DELETE /admin/menu/:id — Delete Menu Item
exports.deleteMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (item) {
      req.flash('success', `"${item.name}" deleted from menu`);
    } else {
      req.flash('error', 'Menu item not found');
    }
    res.redirect('/admin/menu');
  } catch (err) {
    console.error('Delete menu item error:', err);
    req.flash('error', 'Could not delete menu item');
    res.redirect('/admin/menu');
  }
};

// GET /admin/orders — All Orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name')
      .populate('items.menuItem', 'name')
      .sort({ createdAt: -1 });

    res.render('admin/orders', { title: 'Manage Orders', orders });
  } catch (err) {
    console.error('Get all orders error:', err);
    req.flash('error', 'Could not load orders');
    res.redirect('/admin');
  }
};

// POST /admin/orders/:id/status — Update Order Status
exports.updateOrderStatus = async (req, res) => {
  try {
    await Order.findByIdAndUpdate(req.params.id, {
      status: req.body.status
    });
    req.flash('success', 'Order status updated');
    res.redirect('/admin/orders');
  } catch (err) {
    console.error('Update order status error:', err);
    req.flash('error', 'Could not update order status');
    res.redirect('/admin/orders');
  }
};
