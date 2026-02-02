import { Component, inject, signal } from '@angular/core';
import { OrderApiService } from '../../core/api/order-api.service';
import { Order, OrderCreate, OrderStatusUpdate } from '../../shared/models/order.model';
import { PageResponse } from '../../shared/models/pagination.model';
import { ToastService } from '../../shared/services/toast.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MOCK_ORDERS } from '../../shared/mock-data';

@Component({
  selector: 'app-orders-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    StatusBadgeComponent,
    PaginationComponent,
    EmptyStateComponent,
  ],
  templateUrl: './orders-list.component.html',
  styleUrl: './orders-list.component.scss',
})
export class OrdersListComponent {
  private readonly api = inject(OrderApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  orders = signal<Order[]>([]);
  totalElements = signal(0);
  totalPages = signal(0);
  page = signal(0);
  size = 10;
  loading = signal(true);
  error = signal<string | null>(null);
  showCreateModal = signal(false);
  showStatusModal = signal(false);
  selectedOrder = signal<Order | null>(null);
  saving = signal(false);

  createForm = this.fb.nonNullable.group({
    userId: [''],
    items: [''],
  });

  statusForm = this.fb.nonNullable.group({
    status: ['', [Validators.required]],
  });

  constructor() {
    // this.load();
    this.orders.set(MOCK_ORDERS)
    this.loading.set(false);
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api.getOrders({ page: this.page(), size: this.size }).subscribe({
      next: (res) => {
        this.orders.set(res.content ?? []);
        this.totalElements.set(res.totalElements ?? 0);
        this.totalPages.set(res.totalPages ?? 0);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Failed to load orders');
        this.orders.set([]);
      },
      complete: () => this.loading.set(false),
    });
  }

  onPageChange(p: number): void {
    this.page.set(p);
    this.load();
  }

  openCreate(): void {
    this.createForm.reset({ userId: '', items: '' });
    this.showCreateModal.set(true);
  }

  openStatus(o: Order): void {
    this.selectedOrder.set(o);
    this.statusForm.patchValue({ status: o.status ?? '' });
    this.showStatusModal.set(true);
  }

  closeModals(): void {
    this.showCreateModal.set(false);
    this.showStatusModal.set(false);
    this.selectedOrder.set(null);
  }

  onCreate(): void {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const v = this.createForm.getRawValue();
    const items = v.items
      ? v.items.split(',').map((s) => {
          const [productId, qty, price] = s.trim().split(/\s+/);
          return {
            productId: productId || undefined,
            quantity: qty ? parseInt(qty, 10) : undefined,
            price: price ? parseFloat(price) : undefined,
          };
        }).filter((i) => i.productId)
      : undefined;
    this.api.createOrder({ userId: v.userId || undefined, items }).subscribe({
      next: () => {
        this.toast.success('Order created');
        this.closeModals();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Create failed'),
      complete: () => this.saving.set(false),
    });
  }

  onStatusUpdate(): void {
    const o = this.selectedOrder();
    if (!o || this.statusForm.invalid) {
      this.statusForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const status = this.statusForm.getRawValue().status;
    this.api.updateOrderStatus(o.id, { status }).subscribe({
      next: () => {
        this.toast.success('Order status updated');
        this.closeModals();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }
}
