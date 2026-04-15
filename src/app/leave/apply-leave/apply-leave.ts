import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-apply-leave',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './apply-leave.html',
  styleUrls: ['./apply-leave.css']
})
export class ApplyLeaveComponent {
  leaveData = {
    leaveType: '',
    fromDate: '',
    toDate: '',
    reason: ''
  };

  successMessage: string = '';

  submitLeave() {
    if (
      !this.leaveData.leaveType ||
      !this.leaveData.fromDate ||
      !this.leaveData.toDate ||
      !this.leaveData.reason
    ) {
      this.successMessage = 'Please fill all fields';
      return;
    }

    this.successMessage = 'Leave request submitted successfully';
    console.log(this.leaveData);
  }
}