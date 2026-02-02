import { Component, inject, signal } from '@angular/core';
import { NotificationApiService } from '../../core/api/notification-api.service';
import { Notification } from '../../shared/models/notification.model';
import { AuthService } from '../../core/auth/auth.service';
import { ToastService } from '../../shared/services/toast.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { CommonModule } from '@angular/common';
import { MOCK_NOTIFICATIONS } from '../../shared/mock-data';

@Component({
  selector: 'app-notifications-list',
  standalone: true,
  imports: [CommonModule, EmptyStateComponent, ConfirmDialogComponent],
  templateUrl: './notifications-list.component.html',
  styleUrl: './notifications-list.component.scss',
})
export class NotificationsListComponent {
  private readonly api = inject(NotificationApiService);
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);

  notifications = signal<Notification[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  userIdFilter = signal('');
  confirmDelete = signal<Notification | null>(null);
  saving = signal(false);

  constructor() {
    const user = this.auth.user();
    if (user?.id) this.userIdFilter.set(user.id);
    // this.load();
    this.notifications.set(MOCK_NOTIFICATIONS)
    this.loading.set(false);
  }

  load(): void {
    const uid = this.userIdFilter().trim();
    this.loading.set(true);
    this.error.set(null);
    if (uid) {
      this.api.getByUser(uid).subscribe({
        next: (list) => this.notifications.set(list ?? []),
        error: (err) => {
          this.error.set(err?.message ?? 'Failed to load');
          this.notifications.set([]);
        },
        complete: () => this.loading.set(false),
      });
    } else {
      this.notifications.set([]);
      this.loading.set(false);
    }
  }

  markRead(n: Notification): void {
    this.saving.set(true);
    this.api.markAsRead(n.id).subscribe({
      next: () => {
        this.toast.success('Marked as read');
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  confirmDeleteNotification(n: Notification): void {
    this.confirmDelete.set(n);
  }

  onDelete(): void {
    const n = this.confirmDelete();
    if (!n) return;
    this.saving.set(true);
    this.api.delete(n.id).subscribe({
      next: () => {
        this.toast.success('Notification deleted');
        this.confirmDelete.set(null);
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Delete failed'),
      complete: () => this.saving.set(false),
    });
  }
}
