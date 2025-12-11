import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  route: Router = inject(Router);

  onLogin() {
    console.log('navigating to /home');
    this.route.navigateByUrl('/home');
  }
}
