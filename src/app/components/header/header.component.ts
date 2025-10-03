import { Component } from '@angular/core';
import { HostBinding } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent {
  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  @HostBinding('class') className = '';
  darkMode = false;

  ngOnInit() {
    const saved = localStorage.getItem('theme');
    this.darkMode = saved === 'dark';
    this.updateTheme();
  }

  toggleTheme() {
    this.darkMode = !this.darkMode;
    localStorage.setItem('theme', this.darkMode ? 'dark' : 'light');
    this.updateTheme();
  }

  updateTheme() {
    this.className = this.darkMode ? 'dark' : '';
  }
}
