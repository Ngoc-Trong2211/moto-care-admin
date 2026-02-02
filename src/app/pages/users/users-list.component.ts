import { Component, inject, signal, computed } from '@angular/core';
import { UserApiService } from '../../core/api/user-api.service';
import { User, UserCreate, UserUpdate } from '../../shared/models/user.model';
import { ChangePasswordRequest } from '../../shared/models/user.model';
import { ToastService } from '../../shared/services/toast.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MOCK_USERS } from '../../shared/mock-data/mock-data';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    StatusBadgeComponent,
    EmptyStateComponent,
    ConfirmDialogComponent,
  ],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.scss',
})
export class UsersListComponent {
  private readonly api = inject(UserApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  users = signal<User[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  showModal = signal<'create' | 'edit' | 'password' | null>(null);
  selectedUser = signal<User | null>(null);
  confirmDisable = signal<User | null>(null);
  saving = signal(false);

  createForm = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    email: [''],
    password: ['', [Validators.required]],
    roles: [''],
  });

  editForm = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    email: [''],
    roles: [''],
  });

  passwordForm = this.fb.nonNullable.group({
    newPassword: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor() {
  // this.load(); // comment API call
    this.users.set(MOCK_USERS); // dùng mock trực tiếp
    this.loading.set(false);
}
  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api.getUsers().subscribe({
      next: (list) => this.users.set(Array.isArray(list) ? list : (list as unknown as { content?: User[] })?.content ?? []),
      error: (err) => {
        this.error.set(err?.message ?? 'Failed to load users');
        this.users.set([]);
      },
      complete: () => this.loading.set(false),
    });
  }

  openCreate(): void {
    this.createForm.reset({ username: '', email: '', password: '', roles: '' });
    this.showModal.set('create');
  }

  openEdit(user: User): void {
    this.selectedUser.set(user);
    this.editForm.patchValue({
      username: user.username,
      email: user.email ?? '',
      roles: (user.roles ?? []).join(', '),
    });
    this.showModal.set('edit');
  }

  openPassword(user: User): void {
    this.selectedUser.set(user);
    this.passwordForm.reset({ newPassword: '' });
    this.showModal.set('password');
  }

  closeModal(): void {
    this.showModal.set(null);
    this.selectedUser.set(null);
    this.confirmDisable.set(null);
  }

  onCreate(): void {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const v = this.createForm.getRawValue();
    this.api.createUser({
      username: v.username,
      email: v.email || undefined,
      password: v.password,
      roles: v.roles ? v.roles.split(',').map((r) => r.trim()).filter(Boolean) : undefined,
    }).subscribe({
      next: () => {
        this.toast.success('User created');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Create failed'),
      complete: () => this.saving.set(false),
    });
  }

  onUpdate(): void {
    const user = this.selectedUser();
    if (!user || this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const v = this.editForm.getRawValue();
    this.api.updateUser(user.id, {
      username: v.username,
      email: v.email || undefined,
      roles: v.roles ? v.roles.split(',').map((r) => r.trim()).filter(Boolean) : undefined,
    }).subscribe({
      next: () => {
        this.toast.success('User updated');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Update failed'),
      complete: () => this.saving.set(false),
    });
  }

  onChangePassword(): void {
    const user = this.selectedUser();
    if (!user || this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const body: ChangePasswordRequest = { newPassword: this.passwordForm.getRawValue().newPassword };
    this.api.changePassword(user.id, body).subscribe({
      next: () => {
        this.toast.success('Password updated');
        this.closeModal();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Change password failed'),
      complete: () => this.saving.set(false),
    });
  }

  confirmDisableUser(user: User): void {
    this.confirmDisable.set(user);
  }

  onDisable(): void {
    const user = this.confirmDisable();
    if (!user) return;
    this.saving.set(true);
    this.api.disableUser(user.id).subscribe({
      next: () => {
        this.toast.success('User disabled');
        this.closeModal();
        this.load();
      },
      error: (err) => this.toast.error(err?.error?.message ?? 'Disable failed'),
      complete: () => this.saving.set(false),
    });
  }
}
