/**
 * Dữ liệu giả lập thực tế cho MotoCare Admin – tất cả thực thể với ID ổn định cho các quan hệ.
 * Sử dụng cho phát triển local, seed dữ liệu, hoặc mock API. ID là UUID ổn định để các FK khớp.
 */

// ─── Hằng số ID (sử dụng cho khóa ngoại) ─────────────────────────────────
export const MOCK_IDS = {
  users: {
    admin: 'usr-001-admin',
    manager: 'usr-002-manager',
    customer1: 'usr-003-customer1',
    customer2: 'usr-004-customer2',
    customer3: 'usr-005-customer3',
  },
  agencies: {
    downtown: 'agy-001-downtown',
    westside: 'agy-002-westside',
    eastside: 'agy-003-eastside',
  },
  vehicles: {
    bike1: 'veh-001-bike1',
    bike2: 'veh-002-bike2',
    bike3: 'veh-003-bike3',
    bike4: 'veh-004-bike4',
    bike5: 'veh-005-bike5',
  },
  maintenanceTypes: {
    oil: 'mty-001-oil',
    tire: 'mty-002-tire',
    brake: 'mty-003-brake',
    battery: 'mty-004-battery',
    filter: 'mty-005-filter',
  },
  products: {
    oil1: 'prd-001-oil',
    helmet1: 'prd-002-helmet',
    battery1: 'prd-003-battery',
    tire1: 'prd-004-tire',
    charger1: 'prd-005-charger',
  },
  roles: {
    admin: 'rol-001-admin',
    manager: 'rol-002-manager',
    customer: 'rol-003-customer',
  },
  permissions: {
    usersWrite: 'perm-001',
    ordersRead: 'perm-002',
    agenciesManage: 'perm-003',
  },
} as const;

// ─── Người dùng ─────────────────────────────────────────────────────────────
export const MOCK_USERS = [
  {
    id: MOCK_IDS.users.admin,
    username: 'admin',
    email: 'admin@motocare.com',
    enabled: true,
    roles: ['ADMIN'],
    createdAt: '2024-01-15T09:00:00.000Z',
  },
  {
    id: MOCK_IDS.users.manager,
    username: 'sarah.manager',
    email: 'sarah.manager@motocare.com',
    enabled: true,
    roles: ['MANAGER'],
    createdAt: '2024-02-01T10:30:00.000Z',
  },
  {
    id: MOCK_IDS.users.customer1,
    username: 'john.rider',
    email: 'john.rider@email.com',
    enabled: true,
    roles: ['CUSTOMER'],
    createdAt: '2024-03-10T14:20:00.000Z',
  },
  {
    id: MOCK_IDS.users.customer2,
    username: 'maria.garcia',
    email: 'maria.garcia@email.com',
    enabled: true,
    roles: ['CUSTOMER'],
    createdAt: '2024-04-05T11:00:00.000Z',
  },
  {
    id: MOCK_IDS.users.customer3,
    username: 'david.chen',
    email: 'david.chen@email.com',
    enabled: false,
    roles: ['CUSTOMER'],
    createdAt: '2024-05-20T08:45:00.000Z',
  },
];

// ─── Đại lý ─────────────────────────────────────────────────────────────────
export const MOCK_AGENCIES = [
  {
    id: MOCK_IDS.agencies.downtown,
    name: 'MotoCare Downtown',
    code: 'MCD-001',
    address: '123 Main Street, Suite 100',
    phone: '+1-555-0101',
    email: 'downtown@motocare.com',
    active: true,
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.agencies.westside,
    name: 'MotoCare Westside',
    code: 'MCW-002',
    address: '456 Oak Avenue',
    phone: '+1-555-0102',
    email: 'westside@motocare.com',
    active: true,
    createdAt: '2024-01-15T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.agencies.eastside,
    name: 'MotoCare Eastside',
    code: 'MCE-003',
    address: '789 Pine Road',
    phone: '+1-555-0103',
    email: 'eastside@motocare.com',
    active: false,
    createdAt: '2024-02-01T00:00:00.000Z',
  },
];

// ─── Loại bảo dưỡng ─────────────────────────────────────────────────────────
export const MOCK_MAINTENANCE_TYPES = [
  {
    id: MOCK_IDS.maintenanceTypes.oil,
    name: 'Thay dầu',
    description: 'Thay dầu động cơ và lọc dầu',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.maintenanceTypes.tire,
    name: 'Dịch vụ lốp',
    description: 'Kiểm tra, xoay hoặc thay lốp',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.maintenanceTypes.brake,
    name: 'Dịch vụ phanh',
    description: 'Kiểm tra hoặc thay má phanh và dầu phanh',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.maintenanceTypes.battery,
    name: 'Kiểm tra ắc quy',
    description: 'Kiểm tra tình trạng ắc quy và hệ thống sạc',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.maintenanceTypes.filter,
    name: 'Thay lọc gió',
    description: 'Thay lọc gió động cơ',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
];

// ─── Xe ─────────────────────────────────────────────────────────────────────
export const MOCK_VEHICLES = [
  {
    id: MOCK_IDS.vehicles.bike1,
    make: 'Honda',
    model: 'CB500X',
    year: 2022,
    vin: '1HGCV1652NA123456',
    licensePlate: 'MC-AB-1234',
    userId: MOCK_IDS.users.customer1,
    createdAt: '2024-03-15T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.vehicles.bike2,
    make: 'Yamaha',
    model: 'MT-07',
    year: 2021,
    vin: 'JYARP26E1MA078901',
    licensePlate: 'MC-CD-5678',
    userId: MOCK_IDS.users.customer1,
    createdAt: '2024-03-20T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.vehicles.bike3,
    make: 'Kawasaki',
    model: 'Ninja 400',
    year: 2023,
    vin: 'JKAZX4P13PU012345',
    licensePlate: 'MC-EF-9012',
    userId: MOCK_IDS.users.customer2,
    createdAt: '2024-04-10T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.vehicles.bike4,
    make: 'Suzuki',
    model: 'V-Strom 650',
    year: 2020,
    vin: 'JS1GR7K86L2101234',
    licensePlate: 'MC-GH-3456',
    userId: MOCK_IDS.users.customer2,
    createdAt: '2024-05-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.vehicles.bike5,
    make: 'BMW',
    model: 'G 310 R',
    year: 2022,
    vin: 'WB10J0303NZ123456',
    licensePlate: 'MC-IJ-7890',
    userId: MOCK_IDS.users.customer3,
    createdAt: '2024-05-25T00:00:00.000Z',
  },
];

// ─── Bảo dưỡng thực tế ────────────────────────────────────────────────────────
export const MOCK_MAINTENANCES = [
  {
    id: 'mnt-001',
    vehicleId: MOCK_IDS.vehicles.bike1,
    maintenanceTypeId: MOCK_IDS.maintenanceTypes.oil,
    description: 'Thay dầu tổng hợp đầy đủ',
    performedAt: '2024-06-01T10:00:00.000Z',
    mileage: 5200,
    cost: 89.99,
    createdAt: '2024-06-01T12:00:00.000Z',
  },
  {
    id: 'mnt-002',
    vehicleId: MOCK_IDS.vehicles.bike1,
    maintenanceTypeId: MOCK_IDS.maintenanceTypes.filter,
    description: 'Thay lọc gió',
    performedAt: '2024-06-01T10:30:00.000Z',
    mileage: 5200,
    cost: 45.0,
    createdAt: '2024-06-01T12:00:00.000Z',
  },
  {
    id: 'mnt-003',
    vehicleId: MOCK_IDS.vehicles.bike2,
    maintenanceTypeId: MOCK_IDS.maintenanceTypes.brake,
    description: 'Thay má phanh trước',
    performedAt: '2024-05-15T14:00:00.000Z',
    mileage: 18500,
    cost: 165.0,
    createdAt: '2024-05-15T16:00:00.000Z',
  },
  {
    id: 'mnt-004',
    vehicleId: MOCK_IDS.vehicles.bike3,
    maintenanceTypeId: MOCK_IDS.maintenanceTypes.oil,
    description: 'Dịch vụ đầu tiên – thay dầu và lọc',
    performedAt: '2024-05-20T09:00:00.000Z',
    mileage: 600,
    cost: 95.0,
    createdAt: '2024-05-20T11:00:00.000Z',
  },
  {
    id: 'mnt-005',
    vehicleId: MOCK_IDS.vehicles.bike4,
    maintenanceTypeId: MOCK_IDS.maintenanceTypes.tire,
    description: 'Lắp lốp sau mới',
    performedAt: '2024-04-28T11:00:00.000Z',
    mileage: 22000,
    cost: 210.0,
    createdAt: '2024-04-28T13:00:00.000Z',
  },
];

// ─── Nhắc nhở bảo dưỡng ─────────────────────────────────────────────────────
export const MOCK_MAINTENANCE_REMINDERS = [
  {
    id: 'rem-001',
    vehicleId: MOCK_IDS.vehicles.bike1,
    maintenanceTypeId: MOCK_IDS.maintenanceTypes.oil,
    dueDate: '2024-12-01',
    dueMileage: 10200,
    status: 'PENDING' as const,
    createdAt: '2024-06-01T12:00:00.000Z',
  },
  {
    id: 'rem-002',
    vehicleId: MOCK_IDS.vehicles.bike2,
    maintenanceTypeId: MOCK_IDS.maintenanceTypes.oil,
    dueDate: '2024-11-15',
    dueMileage: 21000,
    status: 'PENDING' as const,
    createdAt: '2024-05-15T16:00:00.000Z',
  },
  {
    id: 'rem-003',
    vehicleId: MOCK_IDS.vehicles.bike3,
    maintenanceTypeId: MOCK_IDS.maintenanceTypes.oil,
    dueDate: '2024-11-20',
    dueMileage: 5600,
    status: 'COMPLETED' as const,
    createdAt: '2024-05-20T11:00:00.000Z',
  },
  {
    id: 'rem-004',
    vehicleId: MOCK_IDS.vehicles.bike4,
    maintenanceTypeId: MOCK_IDS.maintenanceTypes.battery,
    dueDate: '2024-10-01',
    dueMileage: 24000,
    status: 'PENDING' as const,
    createdAt: '2024-04-28T13:00:00.000Z',
  },
];

// ─── Lịch hẹn ───────────────────────────────────────────────────────────────
export const MOCK_APPOINTMENTS = [
  {
    id: 'apt-001',
    userId: MOCK_IDS.users.customer1,
    vehicleId: MOCK_IDS.vehicles.bike1,
    agencyId: MOCK_IDS.agencies.downtown,
    scheduledAt: '2024-12-05T09:00:00.000Z',
    status: 'SCHEDULED' as const,
    notes: 'Thay dầu và kiểm tra tổng quát',
    createdAt: '2024-11-20T14:00:00.000Z',
  },
  {
    id: 'apt-002',
    userId: MOCK_IDS.users.customer2,
    vehicleId: MOCK_IDS.vehicles.bike3,
    agencyId: MOCK_IDS.agencies.westside,
    scheduledAt: '2024-11-28T10:30:00.000Z',
    status: 'CONFIRMED' as const,
    notes: '',
    createdAt: '2024-11-18T09:00:00.000Z',
  },
  {
    id: 'apt-003',
    userId: MOCK_IDS.users.customer1,
    vehicleId: MOCK_IDS.vehicles.bike2,
    agencyId: MOCK_IDS.agencies.downtown,
    scheduledAt: '2024-11-15T14:00:00.000Z',
    status: 'COMPLETED' as const,
    notes: 'Dịch vụ phanh đã hoàn tất',
    createdAt: '2024-11-01T11:00:00.000Z',
  },
  {
    id: 'apt-004',
    userId: MOCK_IDS.users.customer2,
    vehicleId: MOCK_IDS.vehicles.bike4,
    agencyId: MOCK_IDS.agencies.westside,
    scheduledAt: '2024-11-10T11:00:00.000Z',
    status: 'CANCELLED' as const,
    notes: 'Khách hủy / dời lịch',
    createdAt: '2024-11-05T08:00:00.000Z',
  },
];

// ─── Sản phẩm ───────────────────────────────────────────────────────────────
export const MOCK_PRODUCTS = [
  {
    id: MOCK_IDS.products.oil1,
    name: 'Dầu động cơ 10W-40 4L',
    description: 'Dầu động cơ xe máy tổng hợp đầy đủ',
    price: 42.99,
    sku: 'OIL-10W40-4L',
    category: 'Dầu nhớt',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.products.helmet1,
    name: 'Mũ bảo hiểm Pro X1',
    description: 'Mũ bảo hiểm full-face đạt chuẩn ECE 22.06',
    price: 189.99,
    sku: 'ACC-HELMET-X1',
    category: 'An toàn',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.products.battery1,
    name: 'Ắc quy 12V 8Ah',
    description: 'Ắc quy thay thế cho hầu hết xe đường phố',
    price: 68.5,
    sku: 'BAT-12V-8AH',
    category: 'Điện',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.products.tire1,
    name: 'Lốp thể thao Touring 160/60ZR17',
    description: 'Lốp sau dùng mọi mùa',
    price: 145.0,
    sku: 'TYR-160-60-17',
    category: 'Lốp',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.products.charger1,
    name: 'Sạc ắc quy thông minh 12V',
    description: 'Sạc nổi cho ắc quy xe máy',
    price: 34.99,
    sku: 'ACC-CHARGER-12',
    category: 'Điện',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
];

// ─── Đơn hàng ───────────────────────────────────────────────────────────────
export const MOCK_ORDERS = [
  {
    id: 'ord-001',
    userId: MOCK_IDS.users.customer1,
    status: 'DELIVERED',
    totalAmount: 132.98,
    items: [
      { productId: MOCK_IDS.products.oil1, quantity: 2, price: 42.99 },
      { productId: MOCK_IDS.products.charger1, quantity: 1, price: 34.99 },
    ],
    createdAt: '2024-10-01T14:30:00.000Z',
  },
  {
    id: 'ord-002',
    userId: MOCK_IDS.users.customer2,
    status: 'SHIPPED',
    totalAmount: 189.99,
    items: [{ productId: MOCK_IDS.products.helmet1, quantity: 1, price: 189.99 }],
    createdAt: '2024-11-15T09:00:00.000Z',
  },
  {
    id: 'ord-003',
    userId: MOCK_IDS.users.customer1,
    status: 'PENDING',
    totalAmount: 213.49,
    items: [
      { productId: MOCK_IDS.products.oil1, quantity: 1, price: 42.99 },
      { productId: MOCK_IDS.products.tire1, quantity: 1, price: 145.0 },
      { productId: MOCK_IDS.products.battery1, quantity: 1, price: 68.5 },
    ],
    createdAt: '2024-11-22T16:45:00.000Z',
  },
  {
    id: 'ord-004',
    userId: MOCK_IDS.users.customer2,
    status: 'PROCESSING',
    totalAmount: 68.5,
    items: [{ productId: MOCK_IDS.products.battery1, quantity: 1, price: 68.5 }],
    createdAt: '2024-11-25T11:20:00.000Z',
  },
];

// ─── Khuyến mãi ─────────────────────────────────────────────────────────────
export const MOCK_PROMOTIONS = [
  {
    id: 'pro-001',
    name: 'Giảm giá mùa đông',
    description: 'Giảm 20% tất cả dịch vụ bảo dưỡng',
    code: 'WINTER20',
    discountType: 'PERCENTAGE' as const,
    discountValue: 20,
    startDate: '2024-11-01',
    endDate: '2025-02-28',
    active: true,
    createdAt: '2024-10-15T00:00:00.000Z',
  },
  {
    id: 'pro-002',
    name: 'Giảm lần đầu',
    description: 'Giảm $15 cho đơn hàng đầu tiên trên $100',
    code: 'FIRST15',
    discountType: 'FIXED' as const,
    discountValue: 15,
    startDate: '2024-01-01',
    endDate: '2025-12-31',
    active: true,
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'pro-003',
    name: 'Black Friday Oil Deal',
    description: 'Giảm 30% dầu chọn lọc',
    code: 'BF-OIL30',
    discountType: 'PERCENTAGE' as const,
    discountValue: 30,
    startDate: '2024-11-29',
    endDate: '2024-11-30',
    active: false,
    createdAt: '2024-11-20T00:00:00.000Z',
  },
];

// ─── Thông báo ─────────────────────────────────────────────────────────────
export const MOCK_NOTIFICATIONS = [
  {
    id: 'not-001',
    userId: MOCK_IDS.users.customer1,
    title: 'Nhắc lịch hẹn',
    message: 'Lịch hẹn dịch vụ của bạn vào ngày 5/12/2024 lúc 9:00 AM.',
    read: false,
    createdAt: '2024-11-28T08:00:00.000Z',
  },
  {
    id: 'not-002',
    userId: MOCK_IDS.users.customer1,
    title: 'Đơn hàng đã giao',
    message: 'Đơn #ord-001 đã được giao.',
    read: true,
    createdAt: '2024-10-05T14:00:00.000Z',
  },
  {
    id: 'not-003',
    userId: MOCK_IDS.users.customer2,
    title: 'Bảo dưỡng sắp tới',
    message: 'Khuyến nghị thay dầu cho Ninja 400 trong vòng 500 miles.',
    read: false,
    createdAt: '2024-11-20T09:00:00.000Z',
  },
  {
    id: 'not-004',
    userId: MOCK_IDS.users.customer2,
    title: 'Khuyến mãi',
    message: 'Sử dụng mã WINTER20 để giảm 20% dịch vụ mùa này.',
    read: false,
    createdAt: '2024-11-01T00:00:00.000Z',
  },
];

// ─── Quyền hạn ──────────────────────────────────────────────────────────────
export const MOCK_PERMISSIONS = [
  {
    id: MOCK_IDS.permissions.usersWrite,
    name: 'Quản lý người dùng',
    code: 'users:write',
    description: 'Tạo, cập nhật và vô hiệu hóa người dùng',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.permissions.ordersRead,
    name: 'Xem đơn hàng',
    code: 'orders:read',
    description: 'Xem danh sách và chi tiết đơn hàng',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.permissions.agenciesManage,
    name: 'Quản lý đại lý',
    code: 'agencies:manage',
    description: 'Tạo, cập nhật, kích hoạt/khóa đại lý',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'perm-004',
    name: 'Quản lý lịch hẹn',
    code: 'appointments:manage',
    description: 'Tạo và cập nhật lịch hẹn',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'perm-005',
    name: 'Xem báo cáo',
    code: 'reports:read',
    description: 'Truy cập dashboard và báo cáo',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
];

// ─── Vai trò ────────────────────────────────────────────────────────────────
export const MOCK_ROLES = [
  {
    id: MOCK_IDS.roles.admin,
    name: 'ADMIN',
    description: 'Toàn quyền trên hệ thống',
    active: true,
    permissions: ['users:write', 'orders:read', 'agencies:manage', 'appointments:manage', 'reports:read'],
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.roles.manager,
    name: 'MANAGER',
    description: 'Quản lý đại lý và vận hành',
    active: true,
    permissions: ['orders:read', 'agencies:manage', 'appointments:manage', 'reports:read'],
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: MOCK_IDS.roles.customer,
    name: 'CUSTOMER',
    description: 'Khách hàng tự phục vụ và quản lý đơn hàng',
    active: true,
    permissions: ['orders:read'],
    createdAt: '2024-01-01T00:00:00.000Z',
  },
];

// ─── Thống kê Dashboard ─────────────────────────────────────────────────────
export const MOCK_DASHBOARD_STATS = {
  users: MOCK_USERS.length,
  orders: MOCK_ORDERS.length,
  vehicles: MOCK_VEHICLES.length,
  appointments: MOCK_APPOINTMENTS.length,
};
