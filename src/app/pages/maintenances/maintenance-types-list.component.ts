import { Component, inject, signal } from '@angular/core';
import { MaintenanceApiService } from '../../core/api/maintenance-api.service';
import { MaintenanceType, MaintenanceTypeCreate, MaintenanceTypeUpdate } from '../../shared/models/maintenance.model';
import { ToastService } from '../../shared/services/toast.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MOCK_MAINTENANCE_TYPES } from '../../shared/mock-data';

@Component({
  selector: 'app-maintenance-types-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, EmptyStateComponent, ConfirmDialogComponent],
  templateUrl: './maintenance-types-list.component.html',
  styleUrl: '../agencies/agencies-list.component.scss',
})
export class MaintenanceTypesListComponent {
  private readonly api = inject(MaintenanceApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  types = signal<MaintenanceType[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  showModal = signal<'create' | 'edit' | null>(null);
  selected = signal<MaintenanceType | null>(null);
  confirmDelete = signal<MaintenanceType | null>(null);
  saving = signal(false);

  createForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: [''],
  });

  editForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: [''],
  });

  constructor() {
    // this.load();
    this.types.set(MOCK_MAINTENANCE_TYPES)
    this.loading.set(false);
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api.getMaintenanceTypes().subscribe({
      next: (list) => this.types.set(list ?? []),
      error: (err) => {
        this.error.set(err?.message ?? 'Failed to load');
        this.types.set([]);
      },
      complete: () => this.loading.set(false),
    });
  }

  openCreate(): void {
    this.createForm.reset({ name: '', description: '' });
    this.showModal.set('create');
  }

  openEdit(t: MaintenanceType): void {
    this.selected.set(t);
    this.editForm.patchValue({ name: t.name, description: t.description ?? '' });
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
    this.api.createMaintenanceType(this.createForm.getRawValue()).subscribe({
      next: () => {
        this.toast.success('Maintenance type created');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Create failed'),
      complete: () => this.saving.set(false),
    });
  }

  onUpdate(): void {
    const t = this.selected();
    if (!t || this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.api.updateMaintenanceType(t.id, this.editForm.getRawValue()).subscribe({
      next: () => {
        this.toast.success('Maintenance type updated');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  confirmDeleteType(t: MaintenanceType): void {
    this.confirmDelete.set(t);
  }

  onDelete(): void {
    const t = this.confirmDelete();
    if (!t) return;
    this.saving.set(true);
    this.api.deleteMaintenanceType(t.id).subscribe({
      next: () => {
        this.toast.success('Maintenance type deleted');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Delete failed'),
      complete: () => this.saving.set(false),
    });
  }
}
