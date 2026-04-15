import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-manage-leaves',
  imports: [CommonModule],
  templateUrl: './manage-leaves.html',
  styleUrl: './manage-leaves.css',
})
export class ManageLeavesComponent{
  leaves = [
  { id: 1, name: 'Teja', type: 'Sick Leave', status: 'Pending' }
];

//   
approve(leave: any) {
    leave.status = 'Approved';
  }

  reject(leave: any) {
    leave.status = 'Rejected';
  }
}
