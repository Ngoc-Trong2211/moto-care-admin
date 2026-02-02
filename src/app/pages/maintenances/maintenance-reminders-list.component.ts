import { Component, inject, signal } from '@angular/core';
import { MaintenanceApiService } from '../../core/api/maintenance-api.service';
import { MaintenanceReminder, MaintenanceReminderCreate } from '../../shared/models/maintenance.model';
import { ToastService } from '../../shared/services/toast.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { ReactiveFormsModule, FormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MOCK_MAINTENANCE_REMINDERS } from '../../shared/mock-data';

@Component({
  selector: 'app-maintenance-reminders-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    StatusBadgeComponent,
    EmptyStateComponent,
    ConfirmDialogComponent,
  ],
  templateUrl: './maintenance-reminders-list.component.html',
  styleUrls: ['../agencies/agencies-list.component.scss', './maintenance-reminders-list.component.scss'],
})
export class MaintenanceRemindersListComponent {
  private readonly api = inject(MaintenanceApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  reminders = signal<MaintenanceReminder[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  vehicleIdFilter = signal('');
  showModal = signal(false);
  confirmDelete = signal<MaintenanceReminder | null>(null);
  saving = signal(false);

  createForm = this.fb.nonNullable.group({
    vehicleId: ['', [Validators.required]],
    maintenanceTypeId: [''],
    dueDate: [''],
    dueMileage: [0 as number],
  });

  constructor() {
    // this.load();
    this.reminders.set(MOCK_MAINTENANCE_REMINDERS)
    this.loading.set(false);
  }

  load(): void {
    const vid = this.vehicleIdFilter().trim();
    this.loading.set(true);
    this.error.set(null);
    if (vid) {
      this.api.getRemindersByVehicle(vid).subscribe({
        next: (list) => this.reminders.set(list ?? []),
        error: (err) => {
          this.error.set(err?.message ?? 'Failed to load');
          this.reminders.set([]);
        },
        complete: () => this.loading.set(false),
      });
    } else {
      this.reminders.set([]);
      this.loading.set(false);
    }
  }

  onVehicleIdChange(v: string): void {
    this.vehicleIdFilter.set(v);
  }

  search(): void {
    this.load();
  }

  openCreate(): void {
    this.createForm.reset({
      vehicleId: this.vehicleIdFilter() || '',
      maintenanceTypeId: '',
      dueDate: '',
      dueMileage: 0,
    });
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
    this.confirmDelete.set(null);
  }

  onCreate(): void {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const v = this.createForm.getRawValue();
    this.api.createReminder({
      vehicleId: v.vehicleId,
      maintenanceTypeId: v.maintenanceTypeId || undefined,
      dueDate: v.dueDate || undefined,
      dueMileage: v.dueMileage || undefined,
    }).subscribe({
      next: () => {
        this.toast.success('Reminder created');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Create failed'),
      complete: () => this.saving.set(false),
    });
  }

  updateStatus(r: MaintenanceReminder, status: string): void {
    this.saving.set(true);
    this.api.updateReminderStatus(r.id, status).subscribe({
      next: () => {
        this.toast.success('Status updated');
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  confirmDeleteReminder(r: MaintenanceReminder): void {
    this.confirmDelete.set(r);
  }

  onDelete(): void {
    const r = this.confirmDelete();
    if (!r) return;
    this.saving.set(true);
    this.api.deleteReminder(r.id).subscribe({
      next: () => {
        this.toast.success('Reminder deleted');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Delete failed'),
      complete: () => this.saving.set(false),
    });
  }
}
