import { Injectable } from '@angular/core';
import { Notice } from '../models/notice';

@Injectable({ providedIn: 'root' })
export class NoticeService {
  private key = 'notices_db';

  getNotices(): Notice[] {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  saveNotice(notice: Notice) {
    const notices = this.getNotices();
    notices.unshift(notice); // Newest first
    localStorage.setItem(this.key, JSON.stringify(notices));
  }

  getStudentNotices(dept: string): Notice[] {
    const today = new Date().toISOString().split('T')[0];
    return this.getNotices().filter(n => 
      (n.dept === dept || n.dept === 'All') && n.expiryDate >= today
    );
  }
}
