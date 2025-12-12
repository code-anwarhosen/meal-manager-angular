import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AppConsts } from '../../../core/constants/constant';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  appName = AppConsts.APP_NAME;

  route: Router = inject(Router);

  onLogin() {
    console.log('navigating to /home');
    this.route.navigateByUrl('/home');
  }
}
