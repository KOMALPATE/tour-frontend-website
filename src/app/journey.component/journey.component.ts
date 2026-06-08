import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-journey.component',
  imports: [],
  standalone: true,
  templateUrl: './journey.component.html',
  styleUrl: './journey.component.css',
})
export class JourneyComponent {
  constructor(private router: Router) {}

  inquiry() {
  this.router.navigate(['/journey/inquiry']);
}
}
