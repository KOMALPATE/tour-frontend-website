import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  constructor(private router: Router) {}

  ngOnInit() {
    const user = localStorage.getItem('user');

    if (!user) {
      this.router.navigate(['/home']);
    }
  }

  openTours() {
    this.router.navigate(['/tours']);
  }
}
