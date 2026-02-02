import { Component, inject, signal, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API } from '../../core/api/api.constants';
import { environment } from '../../../environments/environment';

interface DashboardStats {
  users?: number;
  orders?: number;
  vehicles?: number;
  appointments?: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  private readonly http = inject(HttpClient);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly stats = signal<DashboardStats>({
    users: 0,
    orders: 0,
    vehicles: 0,
    appointments: 0,
  });

  ngOnInit(): void {
    this.http.get<DashboardStats>(API.stats).subscribe({
      next: (data) => this.stats.set({ ...this.stats(), ...data }),
      error: () => {
        this.error.set('Stats API not available');
        this.stats.set({ users: 0, orders: 0, vehicles: 0, appointments: 0 });
      },
      complete: () => this.loading.set(false),
    });
  }
}
