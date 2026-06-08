import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details.component',
  imports: [],
  standalone: true,
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent {
  explore: any;

  highlights: any[] = [];

  attractions: any[] = [];
  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    console.log('Route ID =', id);

    this.http.get(`http://localhost:3000/explore/${id}`).subscribe((data: any) => {
      this.explore = data;
      console.log('Explore Data =', this.explore);
    });
  }
}
