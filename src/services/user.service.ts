import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private mock: UserProfile = {
    id: 1, name: 'Customer User', email: 'customer@example.com', phone: '+91 90000 00000', address: '123 MG Road, Bengaluru'
  };

  getProfile(): Observable<UserProfile> {
    // TODO: GET /customers/{id}
    return of(this.mock);
  }

  updateProfile(profile: Partial<UserProfile>): Observable<UserProfile> {
    // TODO: PUT /customers/{id}
    this.mock = { ...this.mock, ...profile };
    return of(this.mock);
  }

  changePassword(payload: { oldPassword: string; newPassword: string }): Observable<{ status: string }> {
    // TODO: POST /customers/{id}/change-password
    return of({ status: 'OK' });
  }
}
