import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent {
  employee = {
    name: 'Teja',
    employeeId: 'EMP1024',
    role: 'Software Engineer',
    department: 'Engineering',
    email: 'teja@company.com',
    phone: '+91 98765 43210',
    location: 'Hyderabad',
    joiningDate: '12 Jan 2024',
    manager: 'Ramesh Kumar'
  };
}