import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-tours',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tours.html',
  styleUrls: ['./tours.css'],
})
export class Tours implements OnInit {
  tours = signal<any[]>([]);;
  viewmode = false;

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  ngOnInit() {
    this.http.get<any[]>('http://localhost:3000/tours').subscribe((data) => {
      this.tours.set(data);
    });
  }

  // getTours() {
  //   this.http.get<any[]>('http://localhost:3000/tours').subscribe({
  //     next: (data) => {
  //       this.tours = [];
  //       this.viewmode = true;
  //       console.log(data);
  //       console.log('Is Array:', Array.isArray(data));
  //       this.tours = data; // IMPORTANT
  //       console.log('Tours:', this.tours);
  //     },
  //     error: (err) => {},
  //   });
  // }

  goToTourDetails(id: number) {
    this.router.navigate(['/tours', id]);
  }
}
