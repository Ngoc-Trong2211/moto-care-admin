import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  route: string;
  icon?: string;
  children?: { label: string; route: string }[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  readonly expanded = signal(false);
  readonly expandedProducts = signal(false);

  readonly navItems: NavItem[] = [
    { label: 'Bảng điều khiển', route: '/admin/dashboard' },
    { label: 'Người dùng', route: '/admin/users' },
    { label: 'Đại lý', route: '/admin/agencies' },
    {
      label: 'Sản phẩm',
      route: '/admin/products',
      children: [
        { label: 'Sản phẩm xe', route: '/admin/products/vehicle' },
        { label: 'Phụ kiện', route: '/admin/products/accessory' },
        { label: 'Năng lượng', route: '/admin/products/energy' },
      ],
    },
    { label: 'Xe', route: '/admin/vehicles' },
    { label: 'Bảo dưỡng', route: '/admin/maintenances' },
    { label: 'Loại bảo dưỡng', route: '/admin/maintenance-types' },
    { label: 'Nhắc nhở bảo dưỡng', route: '/admin/maintenance-reminders' },
    { label: 'Lịch hẹn', route: '/admin/appointments' },
    { label: 'Đơn hàng', route: '/admin/orders' },
    { label: 'Khuyến mãi', route: '/admin/promotions' },
    { label: 'Thông báo', route: '/admin/notifications' },
    { label: 'Vai trò & Quyền hạn', route: '/admin/roles' },
  ];


  toggle(): void {
    this.expanded.update((v) => !v);
  }

  toggleProducts(): void {
    this.expandedProducts.update((v) => !v);
  }
}
