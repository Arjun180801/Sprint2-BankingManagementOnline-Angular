import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, UserProfile } from '../../../services/user.service';

@Component({
  selector: 'app-customer-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  profile?: UserProfile;
  saving = false;
  message = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getProfile().subscribe(p => this.profile = p);
  }

  save() {
    if (!this.profile) return;
    this.saving = true;
    this.userService.updateProfile(this.profile).subscribe(p => {
      this.profile = p;
      this.message = 'Profile saved (placeholder).';
      this.saving = false;
    });
  }
}
