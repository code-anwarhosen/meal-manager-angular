import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AppConsts } from '../constants/constant';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
  constructor(private router: Router) {}

  logout() {
    console.log('User logged out');
    this.router.navigateByUrl(AppConsts.LOGIN_ROUTE);
  }
}
