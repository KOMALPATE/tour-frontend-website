import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tour-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tour-details.html',
  styleUrl: './tour-details.css',
})
export class TourDetails implements OnInit {
  tour: any;
  safeMapUrl: any = null;
  safeYoutubeUrl: any = null;
  hotels: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private sanitizer: DomSanitizer,
    private router: Router,
  ) {}

  ngOnInit() {
    this.getTourList();
  }

  getTourList() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');

      this.http.get<any>(`http://localhost:3000/tours/${id}`).subscribe((data) => {
        this.tour = data;

        this.loadHotels(data.id);

        // if (data?.youtube_url) {
        //   this.safeYoutubeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(data.youtube_url);
        // }

        if (data?.location) {
          const embedUrl =
            'https://maps.google.com/maps?q=' +
            encodeURIComponent(data.location) +
            '&t=&z=13&ie=UTF8&iwloc=&output=embed';

          this.safeMapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
        }

        console.log('Tour:', data);
      });
    });
  }

  loadHotels(tourId: number) {
    console.log('Tour ID:', tourId);

    this.http.get<any[]>(`http://localhost:3000/hotels/${tourId}`).subscribe({
      next: (data) => {
        console.log('Hotels API Response:', data);

        this.hotels = data;
      },

      error: (err) => {
        console.log('Hotel Error:', err);
      },
    });
  }
  goToHotels() {
    if (this.tour?.id) {
      this.router.navigate(['/hotels', this.tour.id]);
    }
  }
}
