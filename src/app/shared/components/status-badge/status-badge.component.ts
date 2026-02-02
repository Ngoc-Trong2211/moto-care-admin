import { Component, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.scss',
})
export class StatusBadgeComponent {
  readonly status = input.required<string>();
  readonly label = input<string | null>(null);

  get displayLabel(): string {
    return this.label() ?? this.status() ?? '';
  }

  get badgeClass(): string {
    const s = (this.status() ?? '').toUpperCase();
    if (['ACTIVE', 'ENABLED', 'COMPLETED', 'CONFIRMED'].includes(s)) return 'badge-success';
    if (['INACTIVE', 'DISABLED', 'CANCELLED', 'DISMISSED'].includes(s)) return 'badge-danger';
    if (['PENDING', 'SCHEDULED'].includes(s)) return 'badge-warning';
    if (['NO_SHOW'].includes(s)) return 'badge-info';
    return 'badge-default';
  }
}
