import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-hotels',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hotels.html',
  styleUrl: './hotels.css',
})
export class Hotels {
  hotels: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    this.http.get<any[]>(`http://localhost:3000/hotels/${id}`).subscribe({
      next: (data) => {
        this.hotels = data;
        console.log(data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
