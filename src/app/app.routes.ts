import { Routes } from '@angular/router';
import { Admin } from './components/admin/admin';
import { Student } from './components/student/student';

export const routes: Routes = [
  { path: 'admin', component: Admin },
  { path: 'student', component: Student},
  { path: '', redirectTo: '/student', pathMatch: 'full' }
];
