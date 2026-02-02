import { Component, inject, signal } from '@angular/core';
import { PromotionApiService } from '../../core/api/promotion-api.service';
import { Promotion, PromotionCreate, PromotionUpdate } from '../../shared/models/promotion.model';
import { PageResponse } from '../../shared/models/pagination.model';
import { ToastService } from '../../shared/services/toast.service';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MOCK_PROMOTIONS } from '../../shared/mock-data';

@Component({
  selector: 'app-promotions-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PaginationComponent,
    EmptyStateComponent,
    ConfirmDialogComponent,
  ],
  templateUrl: './promotions-list.component.html',
  styleUrl: '../agencies/agencies-list.component.scss',
})
export class PromotionsListComponent {
  private readonly api = inject(PromotionApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  promotions = signal<Promotion[]>([]);
  totalElements = signal(0);
  totalPages = signal(0);
  page = signal(0);
  size = 10;
  loading = signal(true);
  error = signal<string | null>(null);
  showModal = signal<'create' | 'edit' | null>(null);
  selected = signal<Promotion | null>(null);
  confirmDelete = signal<Promotion | null>(null);
  saving = signal(false);

  createForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: [''],
    code: [''],
    discountType: ['PERCENTAGE'],
    discountValue: [0 as number],
    startDate: [''],
    endDate: [''],
  });

  editForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: [''],
    code: [''],
    discountType: ['PERCENTAGE'],
    discountValue: [0 as number],
    startDate: [''],
    endDate: [''],
    active: [true as boolean],
  });

  constructor() {
    // this.load();
    this.promotions.set(MOCK_PROMOTIONS)
    this.loading.set(false); 
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api.getPromotions({ page: this.page(), size: this.size }).subscribe({
      next: (res) => {
        this.promotions.set(res.content ?? []);
        this.totalElements.set(res.totalElements ?? 0);
        this.totalPages.set(res.totalPages ?? 0);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Failed to load');
        this.promotions.set([]);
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
      name: '',
      description: '',
      code: '',
      discountType: 'PERCENTAGE',
      discountValue: 0,
      startDate: '',
      endDate: '',
    });
    this.showModal.set('create');
  }

  openEdit(p: Promotion): void {
    this.selected.set(p);
    this.editForm.patchValue({
      name: p.name,
      description: p.description ?? '',
      code: p.code ?? '',
      discountType: (p.discountType as string) ?? 'PERCENTAGE',
      discountValue: p.discountValue ?? 0,
      startDate: p.startDate ?? '',
      endDate: p.endDate ?? '',
      active: p.active !== false,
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
    this.api.createPromotion({
      name: v.name,
      description: v.description || undefined,
      code: v.code || undefined,
      discountType: v.discountType || undefined,
      discountValue: v.discountValue || undefined,
      startDate: v.startDate || undefined,
      endDate: v.endDate || undefined,
    }).subscribe({
      next: () => {
        this.toast.success('Promotion created');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Create failed'),
      complete: () => this.saving.set(false),
    });
  }

  onUpdate(): void {
    const p = this.selected();
    if (!p || this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const v = this.editForm.getRawValue();
    this.api.updatePromotion(p.id, {
      name: v.name,
      description: v.description || undefined,
      code: v.code || undefined,
      discountType: v.discountType || undefined,
      discountValue: v.discountValue || undefined,
      startDate: v.startDate || undefined,
      endDate: v.endDate || undefined,
      active: v.active,
    }).subscribe({
      next: () => {
        this.toast.success('Promotion updated');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  confirmDeletePromotion(p: Promotion): void {
    this.confirmDelete.set(p);
  }

  onDelete(): void {
    const p = this.confirmDelete();
    if (!p) return;
    this.saving.set(true);
    this.api.deletePromotion(p.id).subscribe({
      next: () => {
        this.toast.success('Promotion deleted');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Delete failed'),
      complete: () => this.saving.set(false),
    });
  }
}
