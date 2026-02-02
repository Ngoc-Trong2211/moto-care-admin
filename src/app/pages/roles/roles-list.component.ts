import { Component, inject, signal } from '@angular/core';
import { RoleApiService } from '../../core/api/role-api.service';
import { Role, RoleCreate, RoleUpdate, Permission, PermissionCreate, PermissionUpdate } from '../../shared/models/role.model';
import { PageResponse } from '../../shared/models/pagination.model';
import { ToastService } from '../../shared/services/toast.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MOCK_ROLES, MOCK_PERMISSIONS } from '../../shared/mock-data/mock-data';

@Component({
  selector: 'app-roles-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    StatusBadgeComponent,
    PaginationComponent,
    EmptyStateComponent,
    ConfirmDialogComponent,
  ],
  templateUrl: './roles-list.component.html',
  styleUrl: '../agencies/agencies-list.component.scss',
})
export class RolesListComponent {
  private readonly api = inject(RoleApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  roles = signal<Role[]>([]);
  permissions = signal<Permission[]>([]);
  totalElements = signal(0);
  totalPages = signal(0);
  page = signal(0);
  size = 10;
  loading = signal(true);
  error = signal<string | null>(null);
  activeTab = signal<'roles' | 'permissions'>('roles');
  showModal = signal<'role-create' | 'role-edit' | 'perm-create' | 'perm-edit' | null>(null);
  selectedRole = signal<Role | null>(null);
  selectedPermission = signal<Permission | null>(null);
  confirmDeleteRole = signal<Role | null>(null);
  confirmDeletePermission = signal<Permission | null>(null);
  saving = signal(false);

  roleCreateForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: [''],
    permissions: [''],
  });

  roleEditForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: [''],
    permissions: [''],
  });

  permCreateForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    code: [''],
    description: [''],
  });

  permEditForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    code: [''],
    description: [''],
  });

  constructor() {
    // this.loadRoles();
    // this.loadPermissions();
    this.roles.set(MOCK_ROLES);
    this.permissions.set(MOCK_PERMISSIONS);
    this.loading.set(false);  
  }

  loadRoles(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api.getRoles({ page: this.page(), size: this.size }).subscribe({
      next: (res) => {
        this.roles.set(res.content ?? []);
        this.totalElements.set(res.totalElements ?? 0);
        this.totalPages.set(res.totalPages ?? 0);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Failed to load roles');
        this.roles.set([]);
      },
      complete: () => this.loading.set(false),
    });
  }

  loadPermissions(): void {
    this.api.getPermissions().subscribe({
      next: (list) => this.permissions.set(list ?? []),
      error: () => this.permissions.set([]),
    });
  }

  onPageChange(p: number): void {
    this.page.set(p);
    this.loadRoles();
  }

  openRoleCreate(): void {
    this.roleCreateForm.reset({ name: '', description: '', permissions: '' });
    this.showModal.set('role-create');
  }

  openRoleEdit(r: Role): void {
    this.selectedRole.set(r);
    this.roleEditForm.patchValue({
      name: r.name,
      description: r.description ?? '',
      permissions: (r.permissions ?? []).join(', '),
    });
    this.showModal.set('role-edit');
  }

  openPermCreate(): void {
    this.permCreateForm.reset({ name: '', code: '', description: '' });
    this.showModal.set('perm-create');
  }

  openPermEdit(p: Permission): void {
    this.selectedPermission.set(p);
    this.permEditForm.patchValue({
      name: p.name,
      code: p.code ?? '',
      description: p.description ?? '',
    });
    this.showModal.set('perm-edit');
  }

  closeModal(): void {
    this.showModal.set(null);
    this.selectedRole.set(null);
    this.selectedPermission.set(null);
    this.confirmDeleteRole.set(null);
    this.confirmDeletePermission.set(null);
  }

  onRoleCreate(): void {
    if (this.roleCreateForm.invalid) {
      this.roleCreateForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const v = this.roleCreateForm.getRawValue();
    this.api.createRole({
      name: v.name,
      description: v.description || undefined,
      permissions: v.permissions ? v.permissions.split(',').map((s) => s.trim()).filter(Boolean) : undefined,
    }).subscribe({
      next: () => {
        this.toast.success('Role created');
        this.closeModal();
        this.loadRoles();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Create failed'),
      complete: () => this.saving.set(false),
    });
  }

  onRoleUpdate(): void {
    const r = this.selectedRole();
    if (!r || this.roleEditForm.invalid) {
      this.roleEditForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const v = this.roleEditForm.getRawValue();
    this.api.updateRole(r.id, {
      name: v.name,
      description: v.description || undefined,
      permissions: v.permissions ? v.permissions.split(',').map((s) => s.trim()).filter(Boolean) : undefined,
    }).subscribe({
      next: () => {
        this.toast.success('Role updated');
        this.closeModal();
        this.loadRoles();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  toggleRoleActive(r: Role): void {
    this.saving.set(true);
    const req = r.active === false ? this.api.activateRole(r.id) : this.api.deactivateRole(r.id);
    req.subscribe({
      next: () => {
        this.toast.success(r.active === false ? 'Role activated' : 'Role deactivated');
        this.loadRoles();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  confirmDeleteRoleClick(r: Role): void {
    this.confirmDeleteRole.set(r);
  }

  onPermCreate(): void {
    if (this.permCreateForm.invalid) {
      this.permCreateForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.api.createPermission(this.permCreateForm.getRawValue()).subscribe({
      next: () => {
        this.toast.success('Permission created');
        this.closeModal();
        this.loadPermissions();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Create failed'),
      complete: () => this.saving.set(false),
    });
  }

  onPermUpdate(): void {
    const p = this.selectedPermission();
    if (!p || this.permEditForm.invalid) {
      this.permEditForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.api.updatePermission(p.id, this.permEditForm.getRawValue()).subscribe({
      next: () => {
        this.toast.success('Permission updated');
        this.closeModal();
        this.loadPermissions();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  confirmDeletePermissionClick(p: Permission): void {
    this.confirmDeletePermission.set(p);
  }

  onRoleDelete(): void {
    const r = this.confirmDeleteRole();
    if (!r) return;
    this.saving.set(true);
    this.api.deactivateRole(r.id).subscribe({
      next: () => {
        this.toast.success('Role deactivated');
        this.closeModal();
        this.loadRoles();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Delete failed'),
      complete: () => this.saving.set(false),
    });
  }

  onPermDelete(): void {
    const p = this.confirmDeletePermission();
    if (!p) return;
    this.saving.set(true);
    this.api.deletePermission(p.id).subscribe({
      next: () => {
        this.toast.success('Permission deleted');
        this.closeModal();
        this.loadPermissions();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Delete failed'),
      complete: () => this.saving.set(false),
    });
  }
}
