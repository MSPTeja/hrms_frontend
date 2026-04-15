import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-leave-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leave-history.html',
  styleUrls: ['./leave-history.css']
})
export class LeaveHistoryComponent {
  leaveRequests = [
    {
      type: 'Sick Leave',
      fromDate: '2026-03-10',
      toDate: '2026-03-11',
      days: 2,
      status: 'Approved'
    },
    {
      type: 'Casual Leave',
      fromDate: '2026-03-18',
      toDate: '2026-03-18',
      days: 1,
      status: 'Pending'
    },
    {
      type: 'Earned Leave',
      fromDate: '2026-02-24',
      toDate: '2026-02-26',
      days: 3,
      status: 'Rejected'
    }
  ];
}