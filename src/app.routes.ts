// src/app.routes.ts
import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

import { LoginComponent } from './components/login/login.component';
import { AdminDashboardComponent } from './components/dashboards/admin-dashboard.component';
import { EmployeeDashboardComponent } from './components/dashboards/employee-dashboard.component';
import { CustomerDashboardComponent } from './components/dashboards/customer-dashboard.component';

import { CustomerListComponent } from './components/customers/customer-list.component';
import { CustomerFormComponent } from './components/customers/customer-form.component';
import { CustomerAccountsComponent } from './components/customer/accounts/accounts.component';
import { CustomerTransactionsComponent } from './components/customer/transactions/transactions.component';
import { TransferMoneyComponent } from './components/customer/transfer/transfer.component';

import { UnauthorizedComponent } from './components/unauthorized/unauthorized.component';

// === Admin components ===
import { AdminCustomersComponent } from './components/admin/customers/admin-customers.component';
import { AdminTransactionsComponent } from './components/admin/transactions/admin-transactions.component';
import { AdminAuditLogsComponent } from './components/admin/audit-logs/admin-audit-logs.component';
import { AdminRolesComponent } from './components/admin/roles/admin-roles.component';

// === Employee components ===
import { EmployeeCustomersComponent } from './components/employee/customers/employee-customers.component';
import { EmployeeAccountsComponent } from './components/employee/accounts/employee-accounts.component';
import { EmployeeTransactionsComponent } from './components/employee/transactions/employee-transactions.component';
import { PendingApprovalsComponent } from './components/employee/pending/pending-approvals.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  // Admin Routes
  {
    path: 'admin/dashboard',
    component: AdminDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'ADMIN' }
  },
  {
    path: 'admin/customers',
    component: AdminCustomersComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'ADMIN' }
  },
  {
    path: 'admin/transactions',
    component: AdminTransactionsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'ADMIN' }
  },
  // Employee Routes
{
  path: 'employee/dashboard',
  component: EmployeeDashboardComponent,
  canActivate: [AuthGuard, RoleGuard],
  data: { role: 'EMPLOYEE' }
},
{
  path: 'employee/customers',
  component: EmployeeCustomersComponent,
  canActivate: [AuthGuard, RoleGuard],
  data: { role: 'EMPLOYEE' }
},
{
  path: 'employee/accounts',
  component: EmployeeAccountsComponent,
  canActivate: [AuthGuard, RoleGuard],
  data: { role: 'EMPLOYEE' }
},
{
  path: 'employee/transactions',
  component: EmployeeTransactionsComponent,
  canActivate: [AuthGuard, RoleGuard],
  data: { role: 'EMPLOYEE' }
},
{
  path: 'employee/pending',
  component: PendingApprovalsComponent,
  canActivate: [AuthGuard, RoleGuard],
  data: { role: 'EMPLOYEE' }
},

  {
    path: 'admin/audit-logs',
    component: AdminAuditLogsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'ADMIN' }
  },
  {
    path: 'admin/roles',
    component: AdminRolesComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'ADMIN' }
  },

  // Employee Routes
  {
    path: 'employee/dashboard',
    component: EmployeeDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'EMPLOYEE' }
  },
  {
    path: 'employee/customers',
    component: EmployeeCustomersComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'EMPLOYEE' }
  },
  {
    path: 'employee/accounts',
    component: EmployeeAccountsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'EMPLOYEE' }
  },
  {
    path: 'employee/transactions',
    component: EmployeeTransactionsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'EMPLOYEE' }
  },
  {
    path: 'employee/approvals',
    component: PendingApprovalsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'EMPLOYEE' }
  },

  // Customer Routes
  { path: 'customer/accounts', component: CustomerAccountsComponent, canActivate: [AuthGuard, RoleGuard], data: { role: 'CUSTOMER' } },
  { path: 'customer/transactions', component: CustomerTransactionsComponent, canActivate: [AuthGuard, RoleGuard], data: { role: 'CUSTOMER' } },
  { path: 'customer/transfer', component: TransferMoneyComponent, canActivate: [AuthGuard, RoleGuard], data: { role: 'CUSTOMER' } },
  {
    path: 'customer/dashboard',
    component: CustomerDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'CUSTOMER' }
  },

  {
    path: 'customer/profile',
    loadComponent: () =>
      import('./components/customer/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'CUSTOMER' }
  },
  {
    path: 'customer/change-password',
    loadComponent: () =>
      import('./components/customer/change-password/change-password.component').then(m => m.ChangePasswordComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'CUSTOMER' }
  },
  {
    path: 'customer/notifications',
    loadComponent: () =>
      import('./components/customer/notifications/notifications.component').then(m => m.NotificationsComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'CUSTOMER' }
  },
  {
    path: 'customer/statements',
    loadComponent: () =>
      import('./components/customer/statements/statements.component').then(m => m.StatementsComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'CUSTOMER' }
  },
  {
    path: 'customer/beneficiaries',
    loadComponent: () =>
      import('./components/customer/beneficiaries/beneficiaries.component').then(m => m.BeneficiariesComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'CUSTOMER' }
  },
  {
    path: 'customer/support',
    loadComponent: () =>
      import('./components/customer/support/support.component').then(m => m.SupportComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'CUSTOMER' }
  },

  // Shared Routes
  {
    path: 'customers',
    component: CustomerListComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { permission: 'customers' }
  },
  {
    path: 'customers/create',
    component: CustomerFormComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { permission: 'customers' }
  },
  {
    path: 'customers/edit/:id',
    component: CustomerFormComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { permission: 'customers' }
  },

  { path: 'unauthorized', component: UnauthorizedComponent },
  { path: '**', redirectTo: '/login' }
];
