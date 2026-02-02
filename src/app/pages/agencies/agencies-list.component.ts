import { Component, inject, signal } from '@angular/core';
import { AgencyApiService } from '../../core/api/agency-api.service';
import { Agency, AgencyCreate, AgencyUpdate } from '../../shared/models/agency.model';
import { PageResponse } from '../../shared/models/pagination.model';
import { ToastService } from '../../shared/services/toast.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MOCK_AGENCIES } from '../../shared/mock-data';

@Component({
  selector: 'app-agencies-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    StatusBadgeComponent,
    PaginationComponent,
    EmptyStateComponent,
    ConfirmDialogComponent,
  ],
  templateUrl: './agencies-list.component.html',
  styleUrl: './agencies-list.component.scss',
})
export class AgenciesListComponent {
  private readonly api = inject(AgencyApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  agencies = signal<Agency[]>([]);
  totalElements = signal(0);
  totalPages = signal(0);
  page = signal(0);
  size = 10;
  loading = signal(true);
  error = signal<string | null>(null);
  showModal = signal<'create' | 'edit' | null>(null);
  selectedAgency = signal<Agency | null>(null);
  confirmDelete = signal<Agency | null>(null);
  saving = signal(false);

  createForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    code: [''],
    address: [''],
    phone: [''],
    email: [''],
  });

  editForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    code: [''],
    address: [''],
    phone: [''],
    email: [''],
  });

  constructor() {
    // this.load();
    this.agencies.set(MOCK_AGENCIES)
    this.loading.set(false)
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api.getAgencies({ page: this.page(), size: this.size }).subscribe({
      next: (res) => {
        this.agencies.set(res.content ?? []);
        this.totalElements.set(res.totalElements ?? 0);
        this.totalPages.set(res.totalPages ?? 0);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Failed to load agencies');
        this.agencies.set([]);
      },
      complete: () => this.loading.set(false),
    });
  }

  onPageChange(p: number): void {
    this.page.set(p);
    this.load();
  }

  openCreate(): void {
    this.createForm.reset({ name: '', code: '', address: '', phone: '', email: '' });
    this.showModal.set('create');
  }

  openEdit(a: Agency): void {
    this.selectedAgency.set(a);
    this.editForm.patchValue({
      name: a.name,
      code: a.code ?? '',
      address: a.address ?? '',
      phone: a.phone ?? '',
      email: a.email ?? '',
    });
    this.showModal.set('edit');
  }

  closeModal(): void {
    this.showModal.set(null);
    this.selectedAgency.set(null);
    this.confirmDelete.set(null);
  }

  onCreate(): void {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.api.createAgency(this.createForm.getRawValue()).subscribe({
      next: () => {
        this.toast.success('Agency created');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Create failed'),
      complete: () => this.saving.set(false),
    });
  }

  onUpdate(): void {
    const a = this.selectedAgency();
    if (!a || this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.api.updateAgency(a.id, this.editForm.getRawValue()).subscribe({
      next: () => {
        this.toast.success('Agency updated');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  toggleActive(a: Agency): void {
    this.saving.set(true);
    const req = a.active === false
      ? this.api.activateAgency(a.id)
      : this.api.deactivateAgency(a.id);
    req.subscribe({
      next: () => {
        this.toast.success(a.active === false ? 'Agency activated' : 'Agency deactivated');
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  confirmDeleteAgency(a: Agency): void {
    this.confirmDelete.set(a);
  }

  onDelete(): void {
    const a = this.confirmDelete();
    if (!a) return;
    this.saving.set(true);
    this.api.deleteAgency(a.id).subscribe({
      next: () => {
        this.toast.success('Agency deleted');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Delete failed'),
      complete: () => this.saving.set(false),
    });
  }
}
