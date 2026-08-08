import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  private htmlElement = document.documentElement;

  public isDarkMode = signal(this.htmlElement.classList.contains('dark'));

  toggleDarkMode() {
    this.htmlElement.classList.toggle('dark');
    this.isDarkMode.set(!this.isDarkMode());
  }
}
