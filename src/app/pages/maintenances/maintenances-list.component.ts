import { Component, inject, signal } from '@angular/core';
import { MaintenanceApiService } from '../../core/api/maintenance-api.service';
import { Maintenance, MaintenanceCreate, MaintenanceUpdate } from '../../shared/models/maintenance.model';
import { PageResponse } from '../../shared/models/pagination.model';
import { ToastService } from '../../shared/services/toast.service';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MOCK_MAINTENANCES } from '../../shared/mock-data';

@Component({
  selector: 'app-maintenances-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PaginationComponent,
    EmptyStateComponent,
    ConfirmDialogComponent,
  ],
  templateUrl: './maintenances-list.component.html',
  styleUrl: '../agencies/agencies-list.component.scss',
})
export class MaintenancesListComponent {
  private readonly api = inject(MaintenanceApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  maintenances = signal<Maintenance[]>([]);
  totalElements = signal(0);
  totalPages = signal(0);
  page = signal(0);
  size = 10;
  loading = signal(true);
  error = signal<string | null>(null);
  showModal = signal<'create' | 'edit' | null>(null);
  selected = signal<Maintenance | null>(null);
  confirmDelete = signal<Maintenance | null>(null);
  saving = signal(false);

  createForm = this.fb.nonNullable.group({
    vehicleId: ['', [Validators.required]],
    maintenanceTypeId: [''],
    description: [''],
    performedAt: [''],
    mileage: [0 as number],
    cost: [0 as number],
  });

  editForm = this.fb.nonNullable.group({
    maintenanceTypeId: [''],
    description: [''],
    performedAt: [''],
    mileage: [0 as number],
    cost: [0 as number],
  });

  constructor() {
    // this.load();
    this.maintenances.set(MOCK_MAINTENANCES)
    this.loading.set(false);
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api.getMaintenances({ page: this.page(), size: this.size }).subscribe({
      next: (res) => {
        this.maintenances.set(res.content ?? []);
        this.totalElements.set(res.totalElements ?? 0);
        this.totalPages.set(res.totalPages ?? 0);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Failed to load');
        this.maintenances.set([]);
      },
      complete: () => this.loading.set(false),
    });
  }

  onPageChange(p: number): void {
    this.page.set(p);
    this.load();
  }

  openCreate(): void {
    this.createForm.reset({
      vehicleId: '',
      maintenanceTypeId: '',
      description: '',
      performedAt: '',
      mileage: 0,
      cost: 0,
    });
    this.showModal.set('create');
  }

  openEdit(m: Maintenance): void {
    this.selected.set(m);
    this.editForm.patchValue({
      maintenanceTypeId: m.maintenanceTypeId ?? '',
      description: m.description ?? '',
      performedAt: m.performedAt ?? '',
      mileage: m.mileage ?? 0,
      cost: m.cost ?? 0,
    });
    this.showModal.set('edit');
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
    this.api.createMaintenance({
      vehicleId: v.vehicleId,
      maintenanceTypeId: v.maintenanceTypeId || undefined,
      description: v.description || undefined,
      performedAt: v.performedAt || undefined,
      mileage: v.mileage || undefined,
      cost: v.cost || undefined,
    }).subscribe({
      next: () => {
        this.toast.success('Maintenance created');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Create failed'),
      complete: () => this.saving.set(false),
    });
  }

  onUpdate(): void {
    const m = this.selected();
    if (!m || this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const v = this.editForm.getRawValue();
    this.api.updateMaintenance(m.id, {
      maintenanceTypeId: v.maintenanceTypeId || undefined,
      description: v.description || undefined,
      performedAt: v.performedAt || undefined,
      mileage: v.mileage || undefined,
      cost: v.cost || undefined,
    }).subscribe({
      next: () => {
        this.toast.success('Maintenance updated');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  confirmDeleteMaintenance(m: Maintenance): void {
    this.confirmDelete.set(m);
  }

  onDelete(): void {
    const m = this.confirmDelete();
    if (!m) return;
    this.saving.set(true);
    this.api.deleteMaintenance(m.id).subscribe({
      next: () => {
        this.toast.success('Maintenance deleted');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Delete failed'),
      complete: () => this.saving.set(false),
    });
  }
}
