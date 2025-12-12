import { NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AppConsts } from '../../../core/constants/constant';
import { AuthService } from '../../../core/services/auth-service';

@Component({
  selector: 'app-header',
  imports: [NgClass],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  userMenuVisible = false;
  appName = AppConsts.APP_NAME;

  constructor(private authSrv: AuthService) {}
  
  onLogoutClick() {
    this.authSrv.logout();
  }
}
