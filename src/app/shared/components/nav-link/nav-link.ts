import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'nav-link',
  imports: [RouterLink, RouterLinkActive, NgClass],
  templateUrl: './nav-link.html',
  styleUrl: './nav-link.css',
})
export class NavLink {
  @Input() link!: string;
  @Input() iconClass!: string
  
  @Input() activeClass!: string;
  @Input() inactiveClass!: string;
}
