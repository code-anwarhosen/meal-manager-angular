import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { AppConsts } from '../../../core/constants/constant';

@Component({
  selector: 'app-signup',
  imports: [RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  appName = AppConsts.APP_NAME;
}
