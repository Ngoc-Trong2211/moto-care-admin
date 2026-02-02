import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { UsersListComponent } from './pages/users/users-list.component';
import { AgenciesListComponent } from './pages/agencies/agencies-list.component';
import { ProductsListComponent } from './pages/products/products-list.component';
import { VehicleProductsListComponent } from './pages/products/vehicle-products-list.component';
import { AccessoryProductsListComponent } from './pages/products/accessory-products-list.component';
import { EnergyProductsListComponent } from './pages/products/energy-products-list.component';
import { VehiclesListComponent } from './pages/vehicles/vehicles-list.component';
import { MaintenancesListComponent } from './pages/maintenances/maintenances-list.component';
import { MaintenanceTypesListComponent } from './pages/maintenances/maintenance-types-list.component';
import { MaintenanceRemindersListComponent } from './pages/maintenances/maintenance-reminders-list.component';
import { AppointmentsListComponent } from './pages/appointments/appointments-list.component';
import { OrdersListComponent } from './pages/orders/orders-list.component';
import { PromotionsListComponent } from './pages/promotions/promotions-list.component';
import { NotificationsListComponent } from './pages/notifications/notifications-list.component';
import { RolesListComponent } from './pages/roles/roles-list.component';

export const routes: Routes = [
  { path: '', redirectTo: '/admin/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'users', component: UsersListComponent },
      { path: 'agencies', component: AgenciesListComponent },
      { path: 'products', component: ProductsListComponent },
      { path: 'products/vehicle', component: VehicleProductsListComponent },
      { path: 'products/accessory', component: AccessoryProductsListComponent },
      { path: 'products/energy', component: EnergyProductsListComponent },
      { path: 'vehicles', component: VehiclesListComponent },
      { path: 'maintenances', component: MaintenancesListComponent },
      { path: 'maintenance-types', component: MaintenanceTypesListComponent },
      { path: 'maintenance-reminders', component: MaintenanceRemindersListComponent },
      { path: 'appointments', component: AppointmentsListComponent },
      { path: 'orders', component: OrdersListComponent },
      { path: 'promotions', component: PromotionsListComponent },
      { path: 'notifications', component: NotificationsListComponent },
      { path: 'roles', component: RolesListComponent },
    ],
  },
  { path: '**', redirectTo: '/admin/dashboard' },
];
