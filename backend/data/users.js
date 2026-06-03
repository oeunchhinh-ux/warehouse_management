export const USERS = {
  super_admin: {
    name: 'Alex Nguyen',
    initials: 'AN',
    roleLabel: 'Super admin',
    badge: 'purple',
    firstView: 'overview',
    access: ['overview', 'inventory', 'purchases', 'expiry', 'alerts', 'bill_sup', 'bill_so', 'bill_int', 'users', 'settings']
  },
  warehouse: {
    name: 'Sara Kim',
    initials: 'SK',
    roleLabel: 'Warehouse manager',
    badge: 'blue',
    firstView: 'inventory',
    access: ['overview', 'inventory', 'purchases', 'expiry', 'alerts']
  },
  accounts: {
    name: 'Ravi Mehta',
    initials: 'RM',
    roleLabel: 'Accounts',
    badge: 'teal',
    firstView: 'bill_sup',
    access: ['overview', 'bill_sup', 'bill_so', 'bill_int']
  }
};
