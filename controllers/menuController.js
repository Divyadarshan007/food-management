const MenuItem = require('../models/MenuItem');

// GET / — Customer Home Page (grouped menu)
exports.getHome = async (req, res) => {
  try {
    const items = await MenuItem.find({ isAvailable: true }).sort({ category: 1, name: 1 });

    // Group items by category
    const grouped = items.reduce((acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    }, {});

    res.render('customer/home', { title: 'Our Menu', grouped });
  } catch (err) {
    console.error('Get home error:', err);
    req.flash('error', 'Could not load menu');
    res.redirect('/login');
  }
};
