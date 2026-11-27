import express from 'express';
import { fetchCustomers, fetchCustomerById, insertCustomer } from '../database/db.js';

const router = express.Router();

// GET /api/customers - List all customers with filters
router.get('/', async (req, res) => {
  try {
    const { search, country, tier, status } = req.query;
    const customers = await fetchCustomers({ search, country, tier, status });
    res.json({
      success: true,
      count: customers.length,
      data: customers
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/customers/:id - Customer details + linked licenses
router.get('/:id', async (req, res) => {
  try {
    const customer = await fetchCustomerById(req.params.id);
    if (!customer) {
      return res.status(404).json({ success: false, error: 'Customer not found' });
    }
    res.json({ success: true, data: customer });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/customers - Create a new customer
router.post('/', async (req, res) => {
  try {
    const { company, fullName, contactName, email, phone, mobile, address1, city, state, country, zip, notes } = req.body;
    if (!email || !email.trim()) {
      return res.status(400).json({ success: false, error: 'Customer email is required' });
    }

    const customer = await insertCustomer({
      company,
      fullName: fullName || contactName,
      contactName: contactName || fullName,
      email,
      phone,
      mobile,
      address1,
      city,
      state,
      country,
      zip,
      notes
    });

    res.status(201).json({
      success: true,
      message: 'Customer created successfully',
      data: customer
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

export default router;
