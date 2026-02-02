-- MotoCare Admin – Mock data seed script (PostgreSQL-style; adjust types for MySQL/MSSQL if needed)
-- Run after table creation. IDs match mock-data.ts for consistency.

-- Users (adjust table/column names to match your schema)
INSERT INTO "user" (id, username, email, enabled, created_at) VALUES
('usr-001-admin', 'admin', 'admin@motocare.com', true, '2024-01-15 09:00:00'),
('usr-002-manager', 'sarah.manager', 'sarah.manager@motocare.com', true, '2024-02-01 10:30:00'),
('usr-003-customer1', 'john.rider', 'john.rider@email.com', true, '2024-03-10 14:20:00'),
('usr-004-customer2', 'maria.garcia', 'maria.garcia@email.com', true, '2024-04-05 11:00:00'),
('usr-005-customer3', 'david.chen', 'david.chen@email.com', false, '2024-05-20 08:45:00')
ON CONFLICT (id) DO NOTHING;

-- Agencies
INSERT INTO agency (id, name, code, address, phone, email, active, created_at) VALUES
('agy-001-downtown', 'MotoCare Downtown', 'MCD-001', '123 Main Street, Suite 100', '+1-555-0101', 'downtown@motocare.com', true, '2024-01-01 00:00:00'),
('agy-002-westside', 'MotoCare Westside', 'MCW-002', '456 Oak Avenue', '+1-555-0102', 'westside@motocare.com', true, '2024-01-15 00:00:00'),
('agy-003-eastside', 'MotoCare Eastside', 'MCE-003', '789 Pine Road', '+1-555-0103', 'eastside@motocare.com', false, '2024-02-01 00:00:00')
ON CONFLICT (id) DO NOTHING;

-- Maintenance types
INSERT INTO maintenance_type (id, name, description, created_at) VALUES
('mty-001-oil', 'Oil Change', 'Engine oil and filter replacement', '2024-01-01 00:00:00'),
('mty-002-tire', 'Tire Service', 'Tire inspection, rotation, or replacement', '2024-01-01 00:00:00'),
('mty-003-brake', 'Brake Service', 'Brake pad and fluid check or replacement', '2024-01-01 00:00:00'),
('mty-004-battery', 'Battery Check', 'Battery health and charging system check', '2024-01-01 00:00:00'),
('mty-005-filter', 'Air Filter Replacement', 'Engine air filter replacement', '2024-01-01 00:00:00')
ON CONFLICT (id) DO NOTHING;

-- Vehicles
INSERT INTO vehicle (id, make, model, year, vin, license_plate, user_id, created_at) VALUES
('veh-001-bike1', 'Honda', 'CB500X', 2022, '1HGCV1652NA123456', 'MC-AB-1234', 'usr-003-customer1', '2024-03-15 00:00:00'),
('veh-002-bike2', 'Yamaha', 'MT-07', 2021, 'JYARP26E1MA078901', 'MC-CD-5678', 'usr-003-customer1', '2024-03-20 00:00:00'),
('veh-003-bike3', 'Kawasaki', 'Ninja 400', 2023, 'JKAZX4P13PU012345', 'MC-EF-9012', 'usr-004-customer2', '2024-04-10 00:00:00'),
('veh-004-bike4', 'Suzuki', 'V-Strom 650', 2020, 'JS1GR7K86L2101234', 'MC-GH-3456', 'usr-004-customer2', '2024-05-01 00:00:00'),
('veh-005-bike5', 'BMW', 'G 310 R', 2022, 'WB10J0303NZ123456', 'MC-IJ-7890', 'usr-005-customer3', '2024-05-25 00:00:00')
ON CONFLICT (id) DO NOTHING;

-- Maintenances
INSERT INTO maintenance (id, vehicle_id, maintenance_type_id, description, performed_at, mileage, cost, created_at) VALUES
('mnt-001', 'veh-001-bike1', 'mty-001-oil', 'Full synthetic oil change', '2024-06-01 10:00:00', 5200, 89.99, '2024-06-01 12:00:00'),
('mnt-002', 'veh-001-bike1', 'mty-005-filter', 'Air filter replaced', '2024-06-01 10:30:00', 5200, 45.00, '2024-06-01 12:00:00'),
('mnt-003', 'veh-002-bike2', 'mty-003-brake', 'Front brake pads replaced', '2024-05-15 14:00:00', 18500, 165.00, '2024-05-15 16:00:00'),
('mnt-004', 'veh-003-bike3', 'mty-001-oil', 'First service – oil and filter', '2024-05-20 09:00:00', 600, 95.00, '2024-05-20 11:00:00'),
('mnt-005', 'veh-004-bike4', 'mty-002-tire', 'New rear tire installed', '2024-04-28 11:00:00', 22000, 210.00, '2024-04-28 13:00:00')
ON CONFLICT (id) DO NOTHING;

-- Maintenance reminders
INSERT INTO maintenance_reminder (id, vehicle_id, maintenance_type_id, due_date, due_mileage, status, created_at) VALUES
('rem-001', 'veh-001-bike1', 'mty-001-oil', '2024-12-01', 10200, 'PENDING', '2024-06-01 12:00:00'),
('rem-002', 'veh-002-bike2', 'mty-001-oil', '2024-11-15', 21000, 'PENDING', '2024-05-15 16:00:00'),
('rem-003', 'veh-003-bike3', 'mty-001-oil', '2024-11-20', 5600, 'COMPLETED', '2024-05-20 11:00:00'),
('rem-004', 'veh-004-bike4', 'mty-004-battery', '2024-10-01', 24000, 'PENDING', '2024-04-28 13:00:00')
ON CONFLICT (id) DO NOTHING;

-- Appointments
INSERT INTO appointment (id, user_id, vehicle_id, agency_id, scheduled_at, status, notes, created_at) VALUES
('apt-001', 'usr-003-customer1', 'veh-001-bike1', 'agy-001-downtown', '2024-12-05 09:00:00', 'SCHEDULED', 'Oil change and general check', '2024-11-20 14:00:00'),
('apt-002', 'usr-004-customer2', 'veh-003-bike3', 'agy-002-westside', '2024-11-28 10:30:00', 'CONFIRMED', NULL, '2024-11-18 09:00:00'),
('apt-003', 'usr-003-customer1', 'veh-002-bike2', 'agy-001-downtown', '2024-11-15 14:00:00', 'COMPLETED', 'Brake service completed', '2024-11-01 11:00:00'),
('apt-004', 'usr-004-customer2', 'veh-004-bike4', 'agy-002-westside', '2024-11-10 11:00:00', 'CANCELLED', 'Customer rescheduled', '2024-11-05 08:00:00')
ON CONFLICT (id) DO NOTHING;

-- Products
INSERT INTO product (id, name, description, price, sku, category, created_at) VALUES
('prd-001-oil', 'Premium 10W-40 Motor Oil 4L', 'Full synthetic motorcycle engine oil', 42.99, 'OIL-10W40-4L', 'Lubricants', '2024-01-01 00:00:00'),
('prd-002-helmet', 'Pro Helmet X1', 'ECE 22.06 certified full-face helmet', 189.99, 'ACC-HELMET-X1', 'Safety', '2024-01-01 00:00:00'),
('prd-003-battery', '12V 8Ah Maintenance-Free Battery', 'Replacement battery for most street bikes', 68.50, 'BAT-12V-8AH', 'Electrical', '2024-01-01 00:00:00'),
('prd-004-tire', 'Sport Touring Tire Rear 160/60ZR17', 'All-season rear tire', 145.00, 'TYR-160-60-17', 'Tires', '2024-01-01 00:00:00'),
('prd-005-charger', 'Smart Battery Charger 12V', 'Float charger for motorcycle batteries', 34.99, 'ACC-CHARGER-12', 'Electrical', '2024-01-01 00:00:00')
ON CONFLICT (id) DO NOTHING;

-- Orders (adjust for your order/order_item schema)
INSERT INTO "order" (id, user_id, status, total_amount, created_at) VALUES
('ord-001', 'usr-003-customer1', 'DELIVERED', 132.98, '2024-10-01 14:30:00'),
('ord-002', 'usr-004-customer2', 'SHIPPED', 189.99, '2024-11-15 09:00:00'),
('ord-003', 'usr-003-customer1', 'PENDING', 213.49, '2024-11-22 16:45:00'),
('ord-004', 'usr-004-customer2', 'PROCESSING', 68.50, '2024-11-25 11:20:00')
ON CONFLICT (id) DO NOTHING;

-- Promotions
INSERT INTO promotion (id, name, description, code, discount_type, discount_value, start_date, end_date, active, created_at) VALUES
('pro-001', 'Winter Service Discount', '20% off all maintenance services', 'WINTER20', 'PERCENTAGE', 20, '2024-11-01', '2025-02-28', true, '2024-10-15 00:00:00'),
('pro-002', 'First Order Off', '$15 off first order over $100', 'FIRST15', 'FIXED', 15, '2024-01-01', '2025-12-31', true, '2024-01-01 00:00:00'),
('pro-003', 'Black Friday Oil Deal', '30% off selected oils', 'BF-OIL30', 'PERCENTAGE', 30, '2024-11-29', '2024-11-30', false, '2024-11-20 00:00:00')
ON CONFLICT (id) DO NOTHING;

-- Notifications
INSERT INTO notification (id, user_id, title, message, read, created_at) VALUES
('not-001', 'usr-003-customer1', 'Appointment Reminder', 'Your service appointment is scheduled for Dec 5, 2024 at 9:00 AM.', false, '2024-11-28 08:00:00'),
('not-002', 'usr-003-customer1', 'Order Shipped', 'Order #ord-001 has been delivered.', true, '2024-10-05 14:00:00'),
('not-003', 'usr-004-customer2', 'Maintenance Due', 'Oil change recommended for your Ninja 400 within 500 miles.', false, '2024-11-20 09:00:00'),
('not-004', 'usr-004-customer2', 'Promotion', 'Use code WINTER20 for 20% off service this season.', false, '2024-11-01 00:00:00')
ON CONFLICT (id) DO NOTHING;

-- Permissions
INSERT INTO permission (id, name, code, description, created_at) VALUES
('perm-001', 'Manage Users', 'users:write', 'Create, update, and disable users', '2024-01-01 00:00:00'),
('perm-002', 'View Orders', 'orders:read', 'View order list and details', '2024-01-01 00:00:00'),
('perm-003', 'Manage Agencies', 'agencies:manage', 'Create, update, activate/deactivate agencies', '2024-01-01 00:00:00'),
('perm-004', 'Manage Appointments', 'appointments:manage', 'Create and update appointments', '2024-01-01 00:00:00'),
('perm-005', 'View Reports', 'reports:read', 'Access dashboard and reports', '2024-01-01 00:00:00')
ON CONFLICT (id) DO NOTHING;

-- Roles
INSERT INTO role (id, name, description, active, created_at) VALUES
('rol-001-admin', 'ADMIN', 'Full system access', true, '2024-01-01 00:00:00'),
('rol-002-manager', 'MANAGER', 'Agency and operations management', true, '2024-01-01 00:00:00'),
('rol-003-customer', 'CUSTOMER', 'Customer self-service and orders', true, '2024-01-01 00:00:00')
ON CONFLICT (id) DO NOTHING;
