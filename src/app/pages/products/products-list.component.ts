import { Component, inject, signal } from '@angular/core';
import { ProductApiService } from '../../core/api/product-api.service';
import { Product, ProductCreate } from '../../shared/models/product.model';
import { PageResponse } from '../../shared/models/pagination.model';
import { ToastService } from '../../shared/services/toast.service';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MOCK_PRODUCTS } from '../../shared/mock-data';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PaginationComponent,
    EmptyStateComponent,
    ConfirmDialogComponent,
  ],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.scss',
})
export class ProductsListComponent {
  private readonly api = inject(ProductApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  products = signal<Product[]>([]);
  totalElements = signal(0);
  totalPages = signal(0);
  page = signal(0);
  size = 10;
  loading = signal(true);
  error = signal<string | null>(null);
  showModal = signal(false);
  confirmDelete = signal<Product | null>(null);
  saving = signal(false);

  createForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: [''],
    price: [0 as number],
    sku: [''],
    category: [''],
  });

  constructor() {
    // this.load();
    this.products.set(MOCK_PRODUCTS)
    this.loading.set(false); 
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api.getProducts({ page: this.page(), size: this.size }).subscribe({
      next: (res) => {
        this.products.set(res.content ?? []);
        this.totalElements.set(res.totalElements ?? 0);
        this.totalPages.set(res.totalPages ?? 0);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Failed to load products');
        this.products.set([]);
      },
      complete: () => this.loading.set(false),
    });
  }

  onPageChange(p: number): void {
    this.page.set(p);
    this.load();
  }

  openCreate(): void {
    this.createForm.reset({ name: '', description: '', price: 0, sku: '', category: '' });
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
    this.api.createProduct({
      name: v.name,
      description: v.description || undefined,
      price: v.price || undefined,
      sku: v.sku || undefined,
      category: v.category || undefined,
    }).subscribe({
      next: () => {
        this.toast.success('Product created');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Create failed'),
      complete: () => this.saving.set(false),
    });
  }

  confirmDeleteProduct(p: Product): void {
    this.confirmDelete.set(p);
  }

  onDelete(): void {
    const p = this.confirmDelete();
    if (!p) return;
    this.saving.set(true);
    this.api.deleteProduct(p.id).subscribe({
      next: () => {
        this.toast.success('Product deleted');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Delete failed'),
      complete: () => this.saving.set(false),
    });
  }
}
