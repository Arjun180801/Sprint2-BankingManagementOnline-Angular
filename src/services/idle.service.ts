import { Injectable, NgZone } from '@angular/core';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class IdleService {
  private timeoutMs = 10 * 60 * 1000; // 10 minutes
  private timer: any;

  constructor(private auth: AuthService, private zone: NgZone) {}

  startWatch() {
    this.resetTimer();
    ['mousemove','keydown','click','scroll','touchstart'].forEach(evt => {
      window.addEventListener(evt, () => this.resetTimer(), { passive: true });
    });
  }

  private resetTimer() {
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.zone.run(() => {
        // Auto logout on inactivity
        this.auth.logout();
      });
    }, this.timeoutMs);
  }
}
