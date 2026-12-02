import { Component, inject } from '@angular/core';
import { UserService } from '../../shared/services/user.service';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { GoogleService } from '../../shared/services/google.service';

@Component({
  imports: [MatIconModule, RouterLink],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  userService = inject(UserService);
  googleService = inject(GoogleService)

  user = this.userService.user;
  googleUser = this.googleService.googleUser

  logout() {
    this.userService.logoutUser();
  }
}