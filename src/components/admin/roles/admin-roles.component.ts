import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';

interface Role {
  id: number;
  name: string;
  description: string;
}

@Component({
  selector: 'app-admin-roles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-roles.component.html',
  styleUrls: ['./admin-roles.component.css']
})
export class AdminRolesComponent {
  roles: Role[] = [];
  newRole: Role = { id: 0, name: '', description: '' };
  editingRole: Role | null = null;

  constructor() {
    this.loadRoles();
  }

  // ✅ Load roles (placeholder – later fetch from backend)
  loadRoles(): void {
    of([
      { id: 1, name: 'ADMIN', description: 'System Administrator' },
      { id: 2, name: 'EMPLOYEE', description: 'Bank Employee' },
      { id: 3, name: 'CUSTOMER', description: 'Bank Customer' }
    ]).subscribe(data => this.roles = data);
  }

  // ✅ Add new role
  addRole(): void {
    if (!this.newRole.name.trim()) return;

    const newId = this.roles.length > 0 ? Math.max(...this.roles.map(r => r.id)) + 1 : 1;
    const roleToAdd: Role = { ...this.newRole, id: newId };

    this.roles.push(roleToAdd);

    // reset input
    this.newRole = { id: 0, name: '', description: '' };

    // TODO: Replace with backend POST /roles
  }

  // ✅ Edit role
  editRole(role: Role): void {
    this.editingRole = { ...role }; // clone to avoid live update
  }

  // ✅ Save edited role
  updateRole(): void {
    if (!this.editingRole) return;

    const index = this.roles.findIndex(r => r.id === this.editingRole!.id);
    if (index > -1) {
      this.roles[index] = { ...this.editingRole };
    }
    this.editingRole = null;

    // TODO: Replace with backend PUT /roles/{id}
  }

  // ✅ Cancel editing
  cancelEdit(): void {
    this.editingRole = null;
  }

  // ✅ Delete role
  deleteRole(id: number): void {
    this.roles = this.roles.filter(r => r.id !== id);

    // TODO: Replace with backend DELETE /roles/{id}
  }
}
