import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { routes } from './app.routes';
import { HeaderComponent } from './components/shared/header/header.component';
import { SidebarComponent } from './components/shared/sidebar/sidebar.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, SidebarComponent],
  template: `
    <div class="app">
      <app-header *ngIf="shouldShowLayout()"></app-header>
      
      <div class="app-body" [class.with-sidebar]="shouldShowLayout()">
        <app-sidebar *ngIf="shouldShowLayout()"></app-sidebar>
        
        <main class="main-content" [class.full-width]="!shouldShowLayout()">
          <router-outlet></router-outlet>
        </main>
      </div>
      
      <footer class="footer" *ngIf="shouldShowLayout()">
        <div class="footer-content">
          <p>&copy; 2024 SecureBank. All rights reserved.</p>
          <div class="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .app {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .app-body {
      flex: 1;
      display: flex;
    }

    .app-body.with-sidebar {
      background: #f8fafc;
    }

    .main-content {
      flex: 1;
      overflow-y: auto;
    }

    .main-content.full-width {
      width: 100%;
    }

    .footer {
      background: #1e293b;
      color: white;
      padding: 20px 0;
      margin-top: auto;
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .footer-links {
      display: flex;
      gap: 20px;
    }

    .footer-links a {
      color: #94a3b8;
      text-decoration: none;
      font-size: 14px;
    }

    .footer-links a:hover {
      color: white;
    }

    @media (max-width: 768px) {
      .app-body.with-sidebar {
        flex-direction: column;
      }

      .footer-content {
        flex-direction: column;
        gap: 10px;
        text-align: center;
      }

      .footer-links {
        justify-content: center;
      }
    }
  `]
})
export class App {
  constructor(private authService: AuthService) {}

  shouldShowLayout(): boolean {
    // Only show header/sidebar/footer when user is authenticated
    return this.authService.isAuthenticated();
  }
}

bootstrapApplication(App, {
  providers: [
    provideRouter(routes)
  ]
});