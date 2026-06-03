import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { USERS } from './data/users.js';
import { connectDatabase } from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', version: '0.1.0', timestamp: new Date().toISOString() });
});

app.post('/api/login', (req, res) => {
  const { email, password, role } = req.body;
  if (!email || !password || !role) {
    return res.status(400).json({ message: 'Email, password and role are required.' });
  }
  if (!email.includes('@')) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }

  const user = USERS[role];
  if (!user) {
    return res.status(400).json({ message: 'Selected role is not supported.' });
  }

  return res.json({
    token: 'demo-session-token',
    email,
    role,
    ...user
  });
});

app.get('/api/dashboard', (req, res) => {
  const role = req.query.role;
  if (!role) {
    return res.status(400).json({ message: 'Role is required to fetch dashboard data.' });
  }

  const user = USERS[role];
  if (!user) {
    return res.status(404).json({ message: 'Dashboard data for the requested role was not found.' });
  }

  return res.json(createDashboard(role));
});

app.use((req, res) => {
  res.status(404).json({ message: 'API endpoint not found.' });
});

async function startServer() {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`StockFlow backend running on http://localhost:${PORT}`);
  });
}

startServer();

function createDashboard(role) {
  const common = {
    overview: {
      heading: 'Your dashboard',
      subheading: 'Role-aware access for StockFlow demo users.',
      summary: 'This dashboard is generated from the backend and updates for each role.',
    }
  };

  if (role === 'super_admin') {
    return {
      ...common,
      metrics: [
        { label: 'Total SKUs', value: '284' },
        { label: 'Open POs', value: '4' },
        { label: 'Critical alerts', value: '3' },
        { label: 'Pending invoices', value: '$7,700' }
      ],
      nav: ['overview', 'inventory', 'purchases', 'expiry', 'alerts', 'bill_sup', 'bill_so', 'bill_int', 'users', 'settings'],
      views: {
        overview: {
          title: 'Full system overview',
          details: ['Warehouse and accounts control in one place.', 'Managed role access for every user.'],
        },
        inventory: {
          title: 'Stock movement',
          table: [
            { sku: 'SKU-001', item: 'Rice 25kg', type: 'In', qty: 120, date: '3 Jun 2026', ref: 'PO-2026-044' },
            { sku: 'SKU-014', item: 'Cooking oil 5L', type: 'Out', qty: 48, date: '2 Jun 2026', ref: 'SO-0221' }
          ]
        },
        purchases: {
          title: 'Purchase tracking',
          table: [
            { po: 'PO-2026-044', supplier: 'AgriSupply Co.', items: 8, value: '$4,200', status: 'In transit' }
          ]
        },
        expiry: {
          title: 'Expiry watch',
          table: [
            { item: 'Dairy blend 2L', batch: 'BT-2208', qty: 60, expiry: '10 Jun 2026', risk: 'Critical' }
          ]
        },
        alerts: {
          title: 'Low stock alerts',
          cards: [
            { label: 'Cooking oil 5L', message: '12 units remaining — threshold 50', level: 'critical' }
          ]
        },
        bill_sup: {
          title: 'Supplier billing',
          table: [
            { invoice: 'INV-1041', supplier: 'AgriSupply Co.', amount: '$4,200', due: '15 Jun', status: 'Pending' }
          ]
        },
        bill_so: {
          title: 'Stock-out billing',
          table: [
            { invoice: 'SO-0221', client: 'Metro Retail Group', amount: '$8,450', status: 'Issued' }
          ]
        },
        bill_int: {
          title: 'Internal cost allocation',
          table: [
            { department: 'Canteen', items: '18 SKUs', value: '$1,240', status: 'Approved' }
          ]
        },
        users: {
          title: 'User management',
          table: [
            { name: 'Alex Nguyen', email: 'alex@co.com', role: 'Super admin', status: 'Active' }
          ]
        },
        settings: {
          title: 'System settings',
          details: ['Company name', 'Default currency', 'Timezone', 'Alert thresholds']
        }
      }
    };
  }

  if (role === 'warehouse') {
    return {
      ...common,
      metrics: [
        { label: 'Total SKUs', value: '284' },
        { label: 'In this week', value: '+320' },
        { label: 'Out this week', value: '-183' },
        { label: 'Active alerts', value: '4' }
      ],
      nav: ['overview', 'inventory', 'purchases', 'expiry', 'alerts'],
      views: {
        overview: {
          title: 'Warehouse dashboard',
          details: ['Track inventory, orders, expiry and low-stock alerts.']
        },
        inventory: {
          title: 'Inventory in / out',
          table: [
            { sku: 'SKU-001', item: 'Rice 25kg', type: 'In', qty: 120, date: '3 Jun 2026', ref: 'PO-2026-044' }
          ]
        },
        purchases: {
          title: 'Active purchase orders',
          table: [
            { po: 'PO-2026-044', supplier: 'AgriSupply Co.', items: 8, value: '$4,200', status: 'In transit' }
          ]
        },
        expiry: {
          title: 'Expiry watch list',
          table: [
            { item: 'Dairy blend 2L', batch: 'BT-2208', qty: 60, expiry: '10 Jun 2026', risk: 'Critical' }
          ]
        },
        alerts: {
          title: 'Low stock alerts',
          cards: [
            { label: 'Cooking oil 5L', message: '12 units remaining — threshold 50', level: 'critical' }
          ]
        }
      }
    };
  }

  return {
    ...common,
    metrics: [
      { label: 'Total billed', value: '$31,780' },
      { label: 'Pending payments', value: '$7,700' },
      { label: 'Draft invoices', value: '1' }
    ],
    nav: ['overview', 'bill_sup', 'bill_so', 'bill_int'],
    views: {
      overview: {
        title: 'Accounts dashboard',
        details: ['Manage supplier invoices and internal billing from one screen.']
      },
      bill_sup: {
        title: 'Supplier invoices',
        table: [
          { invoice: 'INV-1041', supplier: 'AgriSupply Co.', amount: '$4,200', due: '15 Jun', status: 'Pending' }
        ]
      },
      bill_so: {
        title: 'Stock-out invoices',
        table: [
          { invoice: 'SO-0221', client: 'Metro Retail Group', amount: '$8,450', status: 'Issued' }
        ]
      },
      bill_int: {
        title: 'Internal billing',
        table: [
          { department: 'Canteen', items: '18 SKUs', value: '$1,240', status: 'Approved' }
        ]
      }
    }
  };
}
