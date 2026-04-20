import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NoticeService } from '../../services/notice';
import { Notice } from '../../models/notice';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatSelectModule, MatFormFieldModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student implements OnInit {
  allNotices: Notice[] = [];
  filteredNotices: Notice[] = [];
  selectedDept: string = 'All';

  constructor(private noticeService: NoticeService) {}

  ngOnInit() {
    this.loadNotices();
  }

  loadNotices() {
    // Fetches from our Digital File Cabinet (LocalStorage)
    this.allNotices = this.noticeService.getNotices();
    this.filterByDept();
  }

  filterByDept() {
    const today = new Date().toISOString().split('T')[0];
    this.filteredNotices = this.allNotices.filter(n => 
      (n.dept === this.selectedDept || n.dept === 'All') && n.expiryDate >= today
    );
  }
}
