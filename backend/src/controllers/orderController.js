const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
    try {
        const { customerName, serviceType, date } = req.body;

        // Safety Check: Prevent blank orders
        if (!customerName || !serviceType) {
            return res.status(400).json({ msg: 'Customer Name and Service Type are required' });
        }

        const newOrder = new Order({
            customerName,
            serviceType,
            date
        });
        const order = await newOrder.save();
        res.json(order);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.updateStatus = async (req, res) => {
    try {
        const { status, assignedCleaner } = req.body;
        let order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ msg: 'Order not found' });
        }

        if (status) order.status = status;
        if (assignedCleaner !== undefined) order.assignedCleaner = assignedCleaner;

        await order.save();

        res.json(order);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getUserOrders = async (req, res) => {
    try {
        // In a real app, you'd filter by user ID. 
        // For this prototype, we might just return the created order or implement a simple search.
        // Assuming this endpoint might be used to track a specific order or list all for a user/device.
        // For simplicity, let's just return the specific order by ID if provided, or empty list.
        // But per requirements "Views Order Status", likely by ID or simple "My Orders" logic.
        // Let's implement getting a single order by ID which is common for "Track Status"

        if (req.params.id) {
            const order = await Order.findById(req.params.id);
            if (!order) return res.status(404).json({ msg: 'Order not found' });
            return res.json(order);
        }

        // If we want to return all orders for a "user" (by name?)
        const { customerName } = req.query;
        if (customerName) {
            const orders = await Order.find({ customerName }).sort({ createdAt: -1 });
            return res.json(orders);
        }

        res.status(400).json({ msg: 'Please provide order ID or customer name' });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
