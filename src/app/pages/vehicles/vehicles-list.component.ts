import { Component, inject, signal } from '@angular/core';
import { VehicleApiService } from '../../core/api/vehicle-api.service';
import { Vehicle, VehicleCreate, VehicleUpdate } from '../../shared/models/vehicle.model';
import { PageResponse } from '../../shared/models/pagination.model';
import { ToastService } from '../../shared/services/toast.service';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MOCK_VEHICLES } from '../../shared/mock-data/mock-data';

@Component({
  selector: 'app-vehicles-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PaginationComponent,
    EmptyStateComponent,
    ConfirmDialogComponent,
  ],
  templateUrl: './vehicles-list.component.html',
  styleUrl: './vehicles-list.component.scss',
})
export class VehiclesListComponent {
  private readonly api = inject(VehicleApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  vehicles = signal<Vehicle[]>([]);
  totalElements = signal(0);
  totalPages = signal(0);
  page = signal(0);
  size = 10;
  loading = signal(true);
  error = signal<string | null>(null);
  showModal = signal<'create' | 'edit' | null>(null);
  selectedVehicle = signal<Vehicle | null>(null);
  confirmDelete = signal<Vehicle | null>(null);
  saving = signal(false);

  createForm = this.fb.nonNullable.group({
    make: [''],
    model: [''],
    year: [0 as number],
    vin: [''],
    licensePlate: [''],
    userId: [''],
  });

  editForm = this.fb.nonNullable.group({
    make: [''],
    model: [''],
    year: [0 as number],
    vin: [''],
    licensePlate: [''],
    userId: [''],
  });

  constructor() {
    // this.load();
    this.vehicles.set(MOCK_VEHICLES);
    this.loading.set(false);  
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api.getVehicles({ page: this.page(), size: this.size }).subscribe({
      next: (res) => {
        this.vehicles.set(res.content ?? []);
        this.totalElements.set(res.totalElements ?? 0);
        this.totalPages.set(res.totalPages ?? 0);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Failed to load vehicles');
        this.vehicles.set([]);
      },
      complete: () => this.loading.set(false),
    });
  }

  onPageChange(p: number): void {
    this.page.set(p);
    this.load();
  }

  openCreate(): void {
    this.createForm.reset({ make: '', model: '', year: 0, vin: '', licensePlate: '', userId: '' });
    this.showModal.set('create');
  }

  openEdit(v: Vehicle): void {
    this.selectedVehicle.set(v);
    this.editForm.patchValue({
      make: v.make ?? '',
      model: v.model ?? '',
      year: v.year ?? 0,
      vin: v.vin ?? '',
      licensePlate: v.licensePlate ?? '',
      userId: v.userId ?? '',
    });
    this.showModal.set('edit');
  }

  closeModal(): void {
    this.showModal.set(null);
    this.selectedVehicle.set(null);
    this.confirmDelete.set(null);
  }

  onCreate(): void {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const v = this.createForm.getRawValue();
    this.api.createVehicle({
      make: v.make || undefined,
      model: v.model || undefined,
      year: v.year || undefined,
      vin: v.vin || undefined,
      licensePlate: v.licensePlate || undefined,
      userId: v.userId || undefined,
    }).subscribe({
      next: () => {
        this.toast.success('Vehicle created');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Create failed'),
      complete: () => this.saving.set(false),
    });
  }

  onUpdate(): void {
    const v = this.selectedVehicle();
    if (!v || this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const val = this.editForm.getRawValue();
    this.api.updateVehicle(v.id, {
      make: val.make || undefined,
      model: val.model || undefined,
      year: val.year || undefined,
      vin: val.vin || undefined,
      licensePlate: val.licensePlate || undefined,
      userId: val.userId || undefined,
    }).subscribe({
      next: () => {
        this.toast.success('Vehicle updated');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  confirmDeleteVehicle(veh: Vehicle): void {
    this.confirmDelete.set(veh);
  }

  onDelete(): void {
    const v = this.confirmDelete();
    if (!v) return;
    this.saving.set(true);
    this.api.deleteVehicle(v.id).subscribe({
      next: () => {
        this.toast.success('Vehicle deleted');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Delete failed'),
      complete: () => this.saving.set(false),
    });
  }
}
