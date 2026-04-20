import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

// Import these specific Material Modules
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { NoticeService } from '../../services/notice';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule, // This fixes 'mat-form-field' and 'mat-label'
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './admin.html',
  styleUrl: './admin.css' // Ensure this matches your filename
})
export class Admin {
  noticeForm: FormGroup;

  constructor(private fb: FormBuilder, private noticeService: NoticeService) {
    this.noticeForm = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required],
      dept: ['All', Validators.required],
      expiryDate: ['', Validators.required],
      type: ['Event']
    });
  }

  onSubmit() {
    if (this.noticeForm.valid) {
      this.noticeService.saveNotice({
        ...this.noticeForm.value,
        id: Date.now(),
        createdAt: new Date()
      });
      this.noticeForm.reset({dept: 'All', type: 'Event'});
      alert('Notice Circulated Digitally!');
    }
  }
}
