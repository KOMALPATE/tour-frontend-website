import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  tours: any[] = [];
  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  hotel = {
    tour_id: '',
    hotel_name: '',
    location: '',
    price: '',
  };

  ngOnInit() {
    this.http.get<any[]>('http://localhost:3000/tours').subscribe((data) => {
      this.tours = data;
    });
  }

  saveHotel() {
    this.http.post('http://localhost:3000/add-hotel', this.hotel).subscribe({
      next: (res) => {
        console.log(res);
      },
    });
  }
  cancelForm() {
    this.router.navigate(['/home']);
  }
}
