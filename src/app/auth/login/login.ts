// import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [FormsModule, CommonModule],
//   templateUrl: './login.html',
//   styleUrls: ['./login.css']
// })
// export class LoginComponent {
//   email: string = '';
//   password: string = '';
//   errorMessage: string = '';

//   constructor(private router: Router) {}

//   onLogin() {
//     if (!this.email || !this.password) {
//       this.errorMessage = 'Email and password are required';
//       return;
//     }

//     this.errorMessage = '';
//     console.log(this.email, this.password);
//     this.router.navigate(['/dashboard']);
//   }
// }
// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router } from '@angular/router'; // ✅ IMPORTANT

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './login.html',
//   styleUrls: ['./login.css']
// })
// export class LoginComponent {

//   selectedLoginType: 'ADMIN' | 'EMPLOYEE' = 'EMPLOYEE';

//   email = '';
//   password = '';
//   errorMessage = '';

//   constructor(private router: Router) {} // ✅ inject router

//   selectLogin(type: 'ADMIN' | 'EMPLOYEE'): void {
//     this.selectedLoginType = type;
//     this.errorMessage = '';
//   }

//   onLogin(): void {

//     // basic validation
//     if (!this.email || !this.password) {
//       this.errorMessage = 'Email and password are required';
//       return;
//     }

//     this.errorMessage = '';

//     console.log('Login clicked');
//     console.log('Type:', this.selectedLoginType);

//     // ✅ ROUTING LOGIC
//     if (this.selectedLoginType === 'ADMIN') {
//       this.router.navigate(['/admin/dashboard']);
//     } else {
//       this.router.navigate(['/dashboard']); // your previous dashboard
//     }
//   }
// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  selectedLoginType: 'ADMIN' | 'EMPLOYEE' = 'EMPLOYEE';

  email = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router) {}

  selectLogin(type: 'ADMIN' | 'EMPLOYEE'): void {
    this.selectedLoginType = type;
    this.errorMessage = '';
  }

  onLogin(): void {
    if (!this.email || !this.password) {
      this.errorMessage = 'Email and password are required';
      return;
    }

    this.errorMessage = '';

    if (this.selectedLoginType === 'ADMIN') {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/dashboard']);
    }
  }
}