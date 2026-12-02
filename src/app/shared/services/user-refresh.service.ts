import { inject, Injectable } from '@angular/core';
import { UserService } from '../../shared/services/user.service';
import { jwtDecode } from 'jwt-decode';
import { ILoggedInUser } from '../interfaces/user.interface';

@Injectable({
  providedIn: 'root',
})
export class UserRefreshService {
  userService = inject(UserService);
  user = this.userService.user;

  constructor() {
    console.log("User Refresh Service");
    const access_token = localStorage.getItem("access_token")

    if (access_token) {
      const decodedTokenSubject = jwtDecode(access_token) as unknown as ILoggedInUser;
      this.user.set({
        username: decodedTokenSubject.username,
        email: decodedTokenSubject.email,
        roles: decodedTokenSubject.roles
      })
      console.log("Logged user is:", decodedTokenSubject.username)
    }
  }
}
