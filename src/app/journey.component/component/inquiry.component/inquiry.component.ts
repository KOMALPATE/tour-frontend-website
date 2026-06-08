import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inquiry.component',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './inquiry.component.html',
  styleUrls: ['./inquiry.component.css'],
})
export class InquiryComponent {
  inquiry: any = {};
  tours: any[] = [];
  tour: any;
  selectedTourId: number = 0;

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}
  saveInquiry() {
    this.http.post('http://localhost:3000/inquiry', this.inquiry).subscribe(() => {});
  }

  goToExplore() {
    console.log('Selected Tour ID:', this.selectedTourId);

    this.router.navigate(['/journey/details', this.selectedTourId]);
  }

  ngOnInit() {
    this.http.get<any[]>('http://localhost:3000/tour-list').subscribe((data) => {
      this.tours = data;
    });
  }
}
