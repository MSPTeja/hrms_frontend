import { CommonModule } from '@angular/common';
import { compileNgModule } from '@angular/compiler';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-adminlayout',
  imports: [CommonModule,RouterModule],
  templateUrl: './adminlayout.html',
  styleUrl: './adminlayout.css',
})
export class AdminLayoutComponent {}
