import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { Home } from './home/home';
import { TourDetails } from './tour-details/tour-details';
import { Hotels } from './tour-details/component/hotels/hotels';
import { Admin } from './admin/admin';
import { JourneyComponent } from './journey.component/journey.component';

export const routes: Routes = [
  {
    path: 'login',
    component: Login,
  },

  {
    path: 'home',
    component: Home,
  },

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  {
    path: 'register',
    component: Register,
  },
  {
    path: 'tours',
    loadComponent: () => import('./headers/tours/tours').then((m) => m.Tours),
  },
  {
    path: 'tours/:id',
    loadComponent: () => import('./tour-details/tour-details').then((m) => m.TourDetails),
  },
  {
    path: 'hotels/:id',
    component: Hotels,
  },
  {
    path: 'about',
    loadComponent: () => import('./headers/about/about').then((m) => m.About),
  },
  {
    path: 'contact',
    loadComponent: () => import('./headers/contact/contact').then((m) => m.Contact),
  },

  { path: 'admin', component: Admin },

  {
    path: 'journey',
    loadComponent: () =>
      import('./journey.component/journey.component').then((m) => m.JourneyComponent),
  },
  {
    path: 'journey/inquiry',
    loadComponent: () =>
      import('./journey.component/component/inquiry.component/inquiry.component').then(
        (m) => m.InquiryComponent,
      ),
  },

  {
    path: 'journey/details/:id',
    loadComponent: () =>
      import('./journey.component/component/details.component/details.component').then(
        (m) => m.DetailsComponent,
      ),
  },

  {
    path: 'journey/package',
    loadComponent: () =>
      import('./journey.component/component/package.component/package.component').then(
        (m) => m.PackageComponent,
      ),
  },

  {
    path: 'journey/booking',
    loadComponent: () =>
      import('./journey.component/component/booking.component/booking.component').then(
        (m) => m.BookingComponent,
      ),
  },

  {
    path: 'journey/review',
    loadComponent: () =>
      import('./journey.component/component/review.component/review.component').then(
        (m) => m.ReviewComponent,
      ),
  },
];
