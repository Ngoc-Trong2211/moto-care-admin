import { Component, inject, signal } from '@angular/core';
import { AppointmentApiService } from '../../core/api/appointment-api.service';
import {
  Appointment,
  AppointmentCreate,
  AppointmentUpdate,
  AppointmentStatusUpdate,
} from '../../shared/models/appointment.model';
import { PageResponse } from '../../shared/models/pagination.model';
import { ToastService } from '../../shared/services/toast.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MOCK_APPOINTMENTS } from '../../shared/mock-data';

@Component({
  selector: 'app-appointments-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    StatusBadgeComponent,
    PaginationComponent,
    EmptyStateComponent,
    ConfirmDialogComponent,
  ],
  templateUrl: './appointments-list.component.html',
  styleUrl: './appointments-list.component.scss',
})
export class AppointmentsListComponent {
  private readonly api = inject(AppointmentApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  appointments = signal<Appointment[]>([]);
  totalElements = signal(0);
  totalPages = signal(0);
  page = signal(0);
  size = 10;
  loading = signal(true);
  error = signal<string | null>(null);
  showModal = signal<'create' | 'edit' | 'status' | null>(null);
  selected = signal<Appointment | null>(null);
  confirmDelete = signal<Appointment | null>(null);
  saving = signal(false);

  createForm = this.fb.nonNullable.group({
    userId: [''],
    vehicleId: [''],
    agencyId: [''],
    scheduledAt: [''],
    notes: [''],
  });

  editForm = this.fb.nonNullable.group({
    userId: [''],
    vehicleId: [''],
    agencyId: [''],
    scheduledAt: [''],
    notes: [''],
  });

  statusForm = this.fb.nonNullable.group({
    status: ['', [Validators.required]],
  });

  constructor() {
    // this.load();
    this.appointments.set(MOCK_APPOINTMENTS)
    this.loading.set(false);
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api.getAppointments({ page: this.page(), size: this.size }).subscribe({
      next: (res) => {
        this.appointments.set(res.content ?? []);
        this.totalElements.set(res.totalElements ?? 0);
        this.totalPages.set(res.totalPages ?? 0);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Failed to load');
        this.appointments.set([]);
      },
      complete: () => this.loading.set(false),
    });
  }

  onPageChange(p: number): void {
    this.page.set(p);
    this.load();
  }

  openCreate(): void {
    this.createForm.reset({ userId: '', vehicleId: '', agencyId: '', scheduledAt: '', notes: '' });
    this.showModal.set('create');
  }

  openEdit(a: Appointment): void {
    this.selected.set(a);
    this.editForm.patchValue({
      userId: a.userId ?? '',
      vehicleId: a.vehicleId ?? '',
      agencyId: a.agencyId ?? '',
      scheduledAt: a.scheduledAt ?? '',
      notes: a.notes ?? '',
    });
    this.showModal.set('edit');
  }

  openStatus(a: Appointment): void {
    this.selected.set(a);
    this.statusForm.patchValue({ status: a.status ?? '' });
    this.showModal.set('status');
  }

  closeModal(): void {
    this.showModal.set(null);
    this.selected.set(null);
    this.confirmDelete.set(null);
  }

  onCreate(): void {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const v = this.createForm.getRawValue();
    this.api.createAppointment({
      userId: v.userId || undefined,
      vehicleId: v.vehicleId || undefined,
      agencyId: v.agencyId || undefined,
      scheduledAt: v.scheduledAt || undefined,
      notes: v.notes || undefined,
    }).subscribe({
      next: () => {
        this.toast.success('Appointment created');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Create failed'),
      complete: () => this.saving.set(false),
    });
  }

  onUpdate(): void {
    const a = this.selected();
    if (!a || this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const v = this.editForm.getRawValue();
    this.api.updateAppointment(a.id, {
      userId: v.userId || undefined,
      vehicleId: v.vehicleId || undefined,
      agencyId: v.agencyId || undefined,
      scheduledAt: v.scheduledAt || undefined,
      notes: v.notes || undefined,
    }).subscribe({
      next: () => {
        this.toast.success('Appointment updated');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  onStatusUpdate(): void {
    const a = this.selected();
    if (!a || this.statusForm.invalid) {
      this.statusForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const status = this.statusForm.getRawValue().status;
    this.api.updateAppointmentStatus(a.id, { status }).subscribe({
      next: () => {
        this.toast.success('Status updated');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  confirmDeleteAppointment(apt: Appointment): void {
    this.confirmDelete.set(apt);
  }

  onDelete(): void {
    const a = this.confirmDelete();
    if (!a) return;
    this.saving.set(true);
    this.api.deleteAppointment(a.id).subscribe({
      next: () => {
        this.toast.success('Appointment deleted');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Delete failed'),
      complete: () => this.saving.set(false),
    });
  }
}
